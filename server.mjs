import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import OpenAI from "openai";
import { Agent, run } from "@openai/agents";
import { z } from "zod";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = Number(process.env.PORT || 4286);

app.use(express.json({ limit: "25mb" }));
app.use(express.static(__dirname));

const allowedFields = ["Instructional Technology", "Learning Sciences"];

const manuscriptOutputSchema = z.object({
  title: z.string(),
  abstract: z.string(),
  sections: z.array(
    z.object({
      heading: z.string(),
      paragraphs: z.array(z.string()).min(3)
    })
  ).min(7),
  benchmark: z.object({
    summary: z.string(),
    major: z.string()
  }),
  references: z.array(z.string()).min(12),
  reviewFocus: z.array(z.string()).min(3).max(6)
});

const pdfReviewSchema = z.object({
  manuscriptTitle: z.string(),
  summary: z.string(),
  majorComments: z.array(z.string()).min(2).max(5),
  minorComments: z.array(z.string()).min(2).max(5),
  methodologyRating: z.number().int().min(1).max(5),
  recommendation: z.enum(["reject", "major revision", "minor revision", "accept"]),
  apaReferenceIssues: z.array(z.string()).max(5),
  confidenceNote: z.string(),
  reviewPersona: z.object({
    label: z.string(),
    specialty: z.string(),
    stance: z.string()
  }),
  reviewerProfiles: z.array(
    z.object({
      label: z.string(),
      role: z.string(),
      focus: z.string()
    })
  ).min(2).max(3),
  researchLenses: z.array(z.string()).min(3).max(5),
  revisionPriorities: z.array(z.string()).min(3).max(5),
  reviewIssues: z.array(
    z.object({
      section: z.string(),
      issue: z.string(),
      severity: z.enum(["major", "minor"]),
      rationale: z.string(),
      requestedAction: z.string()
    })
  ).min(3).max(5),
  decisionRationale: z.array(z.string()).min(2).max(4),
  reviewerLetters: z.array(z.string()).min(2).max(3),
  editorLetter: z.string(),
  counselMemo: z.string()
});

function getOpenAIClient() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not set. Add it to your environment or .env file.");
  }
  return new OpenAI({ apiKey });
}

function buildSwarmAgents(field) {
  const sharedScope = `You are working only within the academic field of ${field}. Do not drift into unrelated domains.`;

  return {
    theoryAgent: new Agent({
      name: "Theory Track Agent",
      model: "gpt-5.4",
      instructions:
        `${sharedScope} Generate the theoretical framing for a peer-review training manuscript. Focus on learning theory, instructional design logic, and why the topic matters for reviewers. Write enough material to support roughly 900 to 1200 words of final manuscript content.`
    }),
    methodsAgent: new Agent({
      name: "Methods Track Agent",
      model: "gpt-5.4",
      instructions:
        `${sharedScope} Generate a plausible study design, sampling strategy, implementation conditions, and measurement concerns for a review training manuscript. Write enough material to support roughly 900 to 1200 words of final manuscript content.`
    }),
    evidenceAgent: new Agent({
      name: "Evidence Track Agent",
      model: "gpt-5.4",
      instructions:
        `${sharedScope} Generate plausible findings, effect claims, and reporting tensions that create a realistic peer review exercise. Write enough material to support roughly 900 to 1200 words of final manuscript content.`
    }),
    critiqueAgent: new Agent({
      name: "Critique Track Agent",
      model: "gpt-5.4",
      instructions:
        `${sharedScope} Generate benchmark reviewer concerns. Emphasize validity, evidence alignment, measurement, and claims that overreach the data. Write enough material to support roughly 700 to 900 words of final manuscript critique framing.`
    }),
    apaAgent: new Agent({
      name: "APA Reference Agent",
      model: "gpt-5.4",
      instructions:
        `${sharedScope} Produce 12 to 16 realistic APA 7th edition references from instructional technology and learning sciences scholarship. Cite only plausible scholarly sources from the last 10 years unless a classic source is necessary, and return clean reference strings.`
    })
  };
}

async function runSwarmGeneration({ title, field, context, brief }) {
  const agents = buildSwarmAgents(field);
  const promptBase =
    `Topic title: ${title}\nField: ${field}\nContext: ${context}\nBrief: ${brief}\nReturn realistic content for graduate peer-review training.\nTarget final manuscript length: 4,000 to 5,000 words.\nTarget style: APA 7 manuscript with strong graduate-seminar realism.`;

  const [theory, methods, evidence, critique, apaRefs] = await Promise.all([
    run(agents.theoryAgent, `${promptBase}\nProduce the theoretical framing and significance. Cover introduction, literature review, and conceptual grounding.`),
    run(agents.methodsAgent, `${promptBase}\nProduce the method and design concerns. Cover participants, setting, intervention, measures, procedure, and analysis.`),
    run(agents.evidenceAgent, `${promptBase}\nProduce the results and discussion tensions. Cover findings, interpretation, limitations, and implications.`),
    run(agents.critiqueAgent, `${promptBase}\nProduce benchmark reviewer concerns and likely editorial tensions.`),
    run(agents.apaAgent, `${promptBase}\nProduce 12 to 16 APA 7 references relevant to this topic.`)
  ]);

  const manager = new Agent({
    name: "Swarm Manuscript Synthesizer",
    model: "gpt-5.4",
    instructions:
      `Synthesize the specialist outputs into a single APA-style manuscript package for peer-review practice. Keep the scope inside ${field}. The manuscript must be between 4,000 and 5,000 words excluding references. Use APA-style sectioning. Return at least the following major sections: Introduction, Literature Review, Conceptual Framework, Method, Results, Discussion, Limitations, and Implications. Each section should have at least 3 substantive paragraphs. Include 12 to 16 APA 7 references.`,
    outputType: manuscriptOutputSchema
  });

  const managerInput = [
    `Topic title: ${title}`,
    `Field: ${field}`,
    `Context: ${context}`,
    `Brief: ${brief}`,
    `Theory track:\n${theory.finalOutput ?? ""}`,
    `Methods track:\n${methods.finalOutput ?? ""}`,
    `Evidence track:\n${evidence.finalOutput ?? ""}`,
    `Critique track:\n${critique.finalOutput ?? ""}`,
    `APA references draft:\n${apaRefs.finalOutput ?? ""}`,
    "Return JSON matching the required schema. Ensure the total body text reaches roughly 4,000 to 5,000 words."
  ].join("\n\n");

  const synthesis = await run(manager, managerInput);
  return manuscriptOutputSchema.parse(synthesis.finalOutput);
}

async function reviewUploadedPdf({ filename, base64Data }) {
  const client = getOpenAIClient();

  const response = await client.responses.create({
    model: "gpt-5.4",
    input: [
      {
        role: "user",
        content: [
          {
            type: "input_file",
            filename: filename || "uploaded-manuscript.pdf",
            file_data: `data:application/pdf;base64,${base64Data}`
          },
          {
            type: "input_text",
            text:
              "Review this manuscript as a senior PhD-level journal reviewer in instructional technology or learning sciences. Use the voice of an experienced scholar who is constructive, theoretically grounded, methodologically exacting, and professionally respectful. Structure the review as if two complementary reviewers assessed the manuscript: one focused on learning sciences theory/design, and one focused on edtech methods/measurement. Critique the paper through explicit research lenses: theoretical framing, research design and intervention fidelity, measurement and analysis, claim calibration, equity or contextual validity where relevant, and APA scholarly reporting. Prioritize high-impact concerns first, distinguish major from minor problems, avoid vague criticism, and make the revision path clear. Reference specific sections, tables, figures, measures, or claims whenever the manuscript supports that level of specificity. Produce a thorough author-facing review packet. Return JSON only with manuscriptTitle, summary, majorComments, minorComments, methodologyRating (1-5), recommendation (reject|major revision|minor revision|accept), apaReferenceIssues, confidenceNote, reviewPersona ({label, specialty, stance}), reviewerProfiles (2 reviewer profile objects with label, role, focus), researchLenses (3-5 short lens labels), revisionPriorities (3-5 concrete priorities), reviewIssues (3-5 objects with section, issue, severity, rationale, requestedAction), decisionRationale (2-4 short editor rationale points explaining why the recommendation is major/minor/accept/reject), reviewerLetters (2 detailed reviewer letters written from the two reviewer profiles), editorLetter (a detailed decision letter that synthesizes those reviewer perspectives), and counselMemo (a concise revision strategy memo)."
          }
        ]
      }
    ],
    text: {
      format: {
        type: "json_schema",
        name: "pdf_review",
        strict: true,
        schema: {
          type: "object",
          additionalProperties: false,
          properties: {
            manuscriptTitle: { type: "string" },
            summary: { type: "string" },
            majorComments: {
              type: "array",
              items: { type: "string" },
              minItems: 2,
              maxItems: 5
            },
            minorComments: {
              type: "array",
              items: { type: "string" },
              minItems: 2,
              maxItems: 5
            },
            methodologyRating: { type: "integer", minimum: 1, maximum: 5 },
            recommendation: {
              type: "string",
              enum: ["reject", "major revision", "minor revision", "accept"]
            },
            apaReferenceIssues: {
              type: "array",
              items: { type: "string" },
              maxItems: 5
            },
            confidenceNote: { type: "string" },
            reviewPersona: {
              type: "object",
              additionalProperties: false,
              properties: {
                label: { type: "string" },
                specialty: { type: "string" },
                stance: { type: "string" }
              },
              required: ["label", "specialty", "stance"]
            },
            reviewerProfiles: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: false,
                properties: {
                  label: { type: "string" },
                  role: { type: "string" },
                  focus: { type: "string" }
                },
                required: ["label", "role", "focus"]
              },
              minItems: 2,
              maxItems: 3
            },
            researchLenses: {
              type: "array",
              items: { type: "string" },
              minItems: 3,
              maxItems: 5
            },
            revisionPriorities: {
              type: "array",
              items: { type: "string" },
              minItems: 3,
              maxItems: 5
            },
            reviewIssues: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: false,
                properties: {
                  section: { type: "string" },
                  issue: { type: "string" },
                  severity: { type: "string", enum: ["major", "minor"] },
                  rationale: { type: "string" },
                  requestedAction: { type: "string" }
                },
                required: ["section", "issue", "severity", "rationale", "requestedAction"]
              },
              minItems: 3,
              maxItems: 5
            },
            decisionRationale: {
              type: "array",
              items: { type: "string" },
              minItems: 2,
              maxItems: 4
            },
            reviewerLetters: {
              type: "array",
              items: { type: "string" },
              minItems: 2,
              maxItems: 3
            },
            editorLetter: { type: "string" },
            counselMemo: { type: "string" }
          },
          required: [
            "manuscriptTitle",
            "summary",
            "majorComments",
            "minorComments",
            "methodologyRating",
            "recommendation",
            "apaReferenceIssues",
            "confidenceNote",
            "reviewPersona",
            "reviewerProfiles",
            "researchLenses",
            "revisionPriorities",
            "reviewIssues",
            "decisionRationale",
            "reviewerLetters",
            "editorLetter",
            "counselMemo"
          ]
        }
      }
    }
  });

  const text = response.output_text || "{}";
  return pdfReviewSchema.parse(JSON.parse(text));
}

app.post("/api/swarm/topic", async (req, res) => {
  try {
    const { title, field, context, brief } = req.body ?? {};

    if (!title || !context || !brief) {
      return res.status(400).json({ error: "title, context, and brief are required." });
    }

    if (!allowedFields.includes(field)) {
      return res.status(400).json({ error: "field must be Instructional Technology or Learning Sciences." });
    }

    getOpenAIClient();
    const manuscript = await runSwarmGeneration({ title, field, context, brief });
    return res.json({ manuscript });
  } catch (error) {
    return res.status(500).json({
      error: error instanceof Error ? error.message : "Unknown swarm generation error."
    });
  }
});

app.post("/api/review-pdf", async (req, res) => {
  try {
    const { filename, base64Data } = req.body ?? {};

    if (!base64Data) {
      return res.status(400).json({ error: "base64Data is required." });
    }

    getOpenAIClient();
    const review = await reviewUploadedPdf({ filename, base64Data });
    return res.json({ review });
  } catch (error) {
    return res.status(500).json({
      error: error instanceof Error ? error.message : "Unknown PDF review error."
    });
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(port, () => {
  console.log(`PeerPilot running at http://127.0.0.1:${port}`);
});
