const topicLibrary = [
  {
    id: "topic-ai-feedback",
    title: "AI Feedback Timing in Teacher Dashboards",
    field: "Learning Sciences",
    context: "teacher dashboard use in blended middle school classrooms",
    brief:
      "Focus on timing of AI-generated feedback, teacher decision quality, and classroom orchestration.",
    abstract:
      "This mock manuscript examines when AI-generated alerts should surface inside teacher dashboards during blended instruction, arguing that timing influences teacher uptake, intervention quality, and student regulation.",
    paragraphs: [
      "The authors report a semester-long classroom study comparing immediate, delayed, and batched AI feedback prompts inside a teacher-facing dashboard used in blended middle school instruction.",
      "Their central claim is that moderately delayed prompts support better teacher orchestration than immediate prompts, though the manuscript only partially specifies how teacher expertise and prior dashboard familiarity were balanced across conditions.",
      "The results section highlights gains in intervention quality and student task persistence, yet the modeling choices for nested classroom effects and timing thresholds remain underexplained.",
      "The discussion connects the findings to orchestration load and adaptive support design, but it could more directly address whether the dashboard improved learning or simply changed teacher noticing patterns."
    ],
    benchmark: {
      summary:
        "The study raises an important instructional technology question and presents a plausible classroom intervention, but the evidence base needs clearer treatment of timing logic, classroom nesting, and teacher-level variation.",
      major:
        "A strong review should challenge how timing conditions were operationalized, whether dashboard familiarity confounded the treatment effect, and whether the statistical model adequately handled teacher and classroom clustering."
    }
  },
  {
    id: "topic-generative-scaffolding",
    title: "Generative Scaffolding and Self-Regulated Learning",
    field: "Instructional Technology",
    context: "undergraduate online discussion and planning support",
    brief:
      "Examine whether generative AI scaffolds improve planning, monitoring, and reflection without weakening learner agency.",
    abstract:
      "This manuscript investigates whether generative scaffolds embedded in a course platform improve self-regulated learning behaviors during online discussion and assignment planning.",
    paragraphs: [
      "The authors compare a generative planning assistant against a static checklist in a large undergraduate course and argue that scaffolded prompting improved monitoring and revision behavior.",
      "The intervention description is promising, but the manuscript leaves open how often students actually engaged with the scaffold and whether instructor prompting differed across sections.",
      "Although the paper reports gains in planning quality, it does not sufficiently explain the coding scheme used to interpret self-regulation traces or how inter-rater consistency was established.",
      "The manuscript is relevant to instructional technology, but the claims about agency preservation should be tied more carefully to the evidence presented."
    ],
    benchmark: {
      summary:
        "The intervention is relevant and timely, but the study would be stronger with fuller reporting on scaffold uptake, coding validity, and the connection between behavioral traces and agency claims.",
      major:
        "Benchmark feedback should push on how self-regulated learning was operationalized, whether the coding framework was trustworthy, and whether the causal claims exceed what the data support."
    }
  }
];

const pipelineColumns = [
  { title: "Awaiting Assignment", count: 3, body: "Physics and policy manuscripts are waiting for reviewer matching and scope checks." },
  { title: "Under Review", count: 2, body: "Bioethics and life sciences papers are collecting reviewer reports before synthesis." },
  { title: "Revision Pending", count: 1, body: "One economics manuscript is waiting for the author's major revision response." },
  { title: "Final Recommendation", count: 4, body: "Completed cases are archived as comparison material for learners and instructors." }
];

const competencySeed = [
  { label: "Rigor", score: 75 },
  { label: "Specificity", score: 64 },
  { label: "Fairness", score: 86 },
  { label: "Structure", score: 92 },
  { label: "Objectivity", score: 83 }
];

const cohortRows = [
  { name: "Elena Rodriguez", field: "Neuroscience", completion: "100%", quality: "4.8 / 5.0", status: "Published" },
  { name: "Marcus Thorne", field: "Bioethics", completion: "45%", quality: "3.2 / 5.0", status: "Under Review" },
  { name: "Sarah Jenkins", field: "Psychology", completion: "100%", quality: "4.5 / 5.0", status: "Published" },
  { name: "Tobias Weaver", field: "Engineering", completion: "15%", quality: "--", status: "Delayed" }
];

const weaknessRows = [
  { label: "Missing line references", score: 42 },
  { label: "Weak methodological justification", score: 31 },
  { label: "Overgeneralized recommendations", score: 24 },
  { label: "Tone drift in critique sections", score: 18 }
];

const defaultReview = {
  summary:
    "The paper presents a useful overview of AI-supported teacher decision making, but the methods section does not yet justify the strength of its causal claims.",
  major:
    "The authors should clarify how timing conditions were operationalized and whether teacher familiarity with the dashboard influenced the intervention. The results section and model specification need stronger support for classroom-level variation.",
  minor:
    "Several presentation details could be improved, including figure labeling and a clearer explanation of the classroom context in the discussion.",
  editor:
    "Interesting topic and likely suitable for the journal after a stronger methods revision and tighter reporting on classroom design.",
  methodology: 3,
  recommendation: "major revision"
};

const ADMIN_MANUSCRIPTS_STORAGE_KEY = "peerpilot-admin-manuscripts-v1";
const ADMIN_MANUSCRIPT_LIMIT_BYTES = 2_500_000;
const AUTHOR_REVIEW_REQUEST_STORAGE_KEY = "peerpilot-author-review-request-v1";
const AUTHOR_REVIEW_WAIT_MS = 24 * 60 * 60 * 1000;
const REVISION_REVIEW_WAIT_MS = 12 * 60 * 60 * 1000;
const COMMON_REVIEW_WORDS = new Set([
  "about",
  "again",
  "alignment",
  "analysis",
  "authors",
  "because",
  "between",
  "claim",
  "claims",
  "clearer",
  "design",
  "draft",
  "evidence",
  "focus",
  "issue",
  "major",
  "manuscript",
  "measure",
  "method",
  "methods",
  "minor",
  "paper",
  "reporting",
  "results",
  "review",
  "reviewer",
  "section",
  "should",
  "study",
  "their",
  "theory"
]);

function loadAdminManuscripts() {
  try {
    const raw = window.localStorage.getItem(ADMIN_MANUSCRIPTS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function persistAdminManuscripts() {
  try {
    window.localStorage.setItem(
      ADMIN_MANUSCRIPTS_STORAGE_KEY,
      JSON.stringify(state.adminManuscripts)
    );
    return true;
  } catch (error) {
    return false;
  }
}

function loadAuthorReviewRequest() {
  try {
    const raw = window.localStorage.getItem(AUTHOR_REVIEW_REQUEST_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}

function persistAuthorReviewRequest() {
  try {
    if (!state.authorReviewRequest) {
      window.localStorage.removeItem(AUTHOR_REVIEW_REQUEST_STORAGE_KEY);
      return true;
    }
    window.localStorage.setItem(
      AUTHOR_REVIEW_REQUEST_STORAGE_KEY,
      JSON.stringify(state.authorReviewRequest)
    );
    return true;
  } catch (error) {
    return false;
  }
}

const state = {
  currentTopicId: "topic-ai-feedback",
  reviewerSelection: {
    type: "topic",
    id: "topic-ai-feedback"
  },
  adminManuscripts: loadAdminManuscripts(),
  unlockedAdminIds: [],
  currentPdfUrl: "",
  authorReviewRequest: loadAuthorReviewRequest(),
  uploadedPdfReview: null,
  uploadReviewStatus: {
    phase: "idle",
    source: "sample",
    title: "Sample packet active",
    detail: "No manuscript uploaded yet."
  },
  authorDraft: {
    responseOne:
      "We thank Reviewer 1 for highlighting the need to clarify the methodological logic. In the revision, we will expand the sampling and analysis rationale, specify how timing conditions were defined, and point readers to the updated method subsection.",
    responseTwo:
      "We appreciate Reviewer 2's concern and will revise the manuscript to explain implementation fidelity, dashboard familiarity, and the relationship between observed teacher action and the claims made in the discussion.",
    coverLetter:
      "Dear Editor, we appreciate the thoughtful reviews. The revision will strengthen the method description, clarify the analytic model, temper claims that exceed the evidence, and improve the alignment between findings and implications."
  },
  review: { ...defaultReview },
  score: 84,
  scoreBand: "High proficiency",
  feedbackMetrics: competencySeed.map((item) => ({ ...item })),
  strengths: [
    "Your tone stays professional and avoids hostile reviewer language.",
    "You separate major concerns from presentation issues clearly."
  ],
  missed: [
    "You should cite the relevant figure or section directly when challenging methods.",
    "The review could say more about statistical power and control-group design."
  ],
  counsel:
    "Your review is credible and balanced, but the next step is precision. Anchor major critiques to explicit sections, figures, or statistical details so authors and editors can act on them immediately."
};

const views = Array.from(document.querySelectorAll(".view"));
const navButtons = Array.from(document.querySelectorAll("[data-view-target]"));
const toast = document.getElementById("toast");
const methodologyButtons = Array.from(document.querySelectorAll("#methodology-rating button"));
const recommendationButtons = Array.from(document.querySelectorAll("#recommendation-choice button"));
const form = document.getElementById("review-form");
const topicForm = document.getElementById("topic-form");
const pdfFrame = document.getElementById("manuscript-pdf-frame");
const downloadPdfButton = document.getElementById("download-manuscript-pdf");
const downloadAdminPdfButton = document.getElementById("download-admin-manuscript-pdf");
const pdfUploadInput = document.getElementById("pdf-upload-input");
const analyzeUploadedPdfButton = document.getElementById("analyze-uploaded-pdf");
const resetUploadedReviewButton = document.getElementById("reset-uploaded-review");
const authorForm = document.getElementById("author-form");
const feedbackToAuthorButton = document.getElementById("feedback-to-author");
const authorToReviewButton = document.getElementById("author-to-review");
const reviewerPasscodeForm = document.getElementById("reviewer-passcode-form");
const reviewerPasscodeInput = document.getElementById("reviewer-passcode-input");
const reviewerUseTopicButton = document.getElementById("reviewer-use-topic");
const adminManuscriptForm = document.getElementById("admin-manuscript-form");
const runtimeMode = window.PEERPILOT_RUNTIME_MODE || "live";
const isStaticDemo = runtimeMode === "demo";
const topnavButtons = Array.from(document.querySelectorAll(".topnav [data-view-target]"));
const validViewNames = new Set(views.map((view) => view.dataset.view).filter(Boolean));

function resolveViewName(viewName) {
  return validViewNames.has(viewName) ? viewName : "landing";
}

function getCurrentTopic() {
  return topicLibrary.find((topic) => topic.id === state.currentTopicId) ?? topicLibrary[0];
}

function getSelectedAdminManuscript() {
  if (state.reviewerSelection.type !== "admin") return null;
  return state.adminManuscripts.find((item) => item.id === state.reviewerSelection.id) ?? null;
}

function isAdminManuscriptUnlocked(manuscriptId) {
  return state.unlockedAdminIds.includes(manuscriptId);
}

function buildAdminBenchmark(manuscript) {
  return {
    summary: `This instructor-uploaded manuscript addresses a plausible ${manuscript.field.toLowerCase()} problem, but the review should test whether the design, reporting, and evidence trail are strong enough for editorial confidence.`,
    major: `A strong review should challenge whether ${manuscript.title.toLowerCase()} is supported by clearly reported methods, evidence aligned to the core claim, and APA-consistent scholarly reporting.`
  };
}

function getCurrentReviewerContext() {
  const selectedAdmin = getSelectedAdminManuscript();
  if (selectedAdmin) {
    const isUnlocked = isAdminManuscriptUnlocked(selectedAdmin.id);
    return {
      type: "admin",
      title: selectedAdmin.title,
      field: selectedAdmin.field,
      abstract: isUnlocked
        ? selectedAdmin.note || `Instructor-uploaded manuscript for ${selectedAdmin.field.toLowerCase()} review practice.`
        : "This manuscript is locked. Enter the reviewer passcode to view the PDF and submit the review.",
      pdfUrl: isUnlocked ? selectedAdmin.pdfDataUrl : "",
      fileName: selectedAdmin.fileName,
      isLocked: !isUnlocked,
      benchmark: buildAdminBenchmark(selectedAdmin),
      previewHtml: isUnlocked
        ? `<p><strong>Instructor note.</strong> ${selectedAdmin.note || "Use the uploaded PDF as your primary evidence source and write a full review."}</p>`
        : `<p><strong>Locked reviewer packet.</strong> The PDF and review form unlock after the correct passcode is entered.</p>`
    };
  }

  const topic = getCurrentTopic();
  const bundle = ensureTopicAssets(topic);
  return {
    type: "topic",
    title: topic.title,
    field: topic.field,
    abstract: topic.abstract,
    pdfUrl: bundle.pdfUrl,
    fileName: `${slugify(topic.title) || "peerpilot-manuscript"}.pdf`,
    isLocked: false,
    benchmark: topic.benchmark,
    previewHtml: bundle.apaSections
      .filter((section) => section.heading !== "References")
      .map((section) => `<p><strong>${section.heading}.</strong> ${section.paragraphs[0]}</p>`)
      .join("")
  };
}

function sanitizePdfText(value) {
  return value
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function toPlainAscii(value) {
  return value.replace(/[^\x20-\x7E]/g, " ").replace(/\s+/g, " ").trim();
}

function wrapText(text, maxChars = 86) {
  const words = toPlainAscii(text).split(" ").filter(Boolean);
  const lines = [];
  let current = "";

  words.forEach((word) => {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  });

  if (current) lines.push(current);
  return lines;
}

function byteLength(text) {
  return new TextEncoder().encode(text).length;
}

function countWords(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function buildDemoUploadedReview(fileName) {
  const topic = getCurrentTopic();
  const displayName = fileName?.replace(/\.pdf$/i, "") || `${topic.title} Draft`;

  return {
    manuscriptTitle: displayName,
    summary: `Static demo review generated for ${displayName}. This packet simulates what an AI review would return after manuscript upload.`,
    majorComments: [
      `The manuscript's central claim is promising, but the connection between ${topic.context} and the evidence reported is still under-justified.`,
      "The methods and reporting logic need clearer support before the strongest implications can be accepted."
    ],
    minorComments: [
      "Clarify terminology across the introduction and discussion.",
      "Tighten table labels and reference formatting for consistency."
    ],
    methodologyRating: 3,
    recommendation: "major revision",
    apaReferenceIssues: [
      "Check APA capitalization and journal title formatting."
    ],
    confidenceNote: "Static demo mode uses a local sample review rather than a live API call.",
    reviewPersona: {
      label: "Senior PhD Reviewer",
      specialty: `${topic.field} scholar focused on learning design, measurement, and causal claims`,
      stance: "Constructive, methodologically exacting, and skeptical of overclaiming."
    },
    reviewerProfiles: [
      {
        label: "Reviewer 1",
        role: "Learning Sciences Theory & Design",
        focus: "Conceptual framing, intervention logic, educational significance, and section-level argument clarity."
      },
      {
        label: "Reviewer 2",
        role: "EdTech Methods & Measurement",
        focus: "Research design, validity, analysis, reporting transparency, and measure-level auditability."
      }
    ],
    researchLenses: [
      "Theoretical framing and fit with learning sciences literature",
      "Research design, comparison logic, and intervention fidelity",
      "Measurement validity, analytic transparency, and claim calibration",
      "APA reporting quality and practical significance for educational settings"
    ],
    revisionPriorities: [
      "Clarify the chain from theory to design decisions and outcome claims.",
      "Show how measures, controls, and analytic choices support the manuscript's strongest conclusions.",
      "Tighten APA reporting and make implementation details easier for a reviewer to audit."
    ],
    reviewIssues: [
      {
        section: "Introduction",
        issue: "Theory-to-design alignment",
        severity: "major",
        rationale: "The introduction does not yet show how the learning theory justifies the intervention moves and expected mechanisms.",
        requestedAction: "Revise the introduction and design rationale to make the conceptual chain explicit."
      },
      {
        section: "Methods/Results",
        issue: "Measurement and analytic transparency",
        severity: "major",
        rationale: "The paper does not yet make the validity of outcome measures and the analytic model easy to inspect.",
        requestedAction: "Strengthen methods and results reporting with clearer measure definitions, model specification, and clustering logic."
      },
      {
        section: "References",
        issue: "APA and scholarly reporting",
        severity: "minor",
        rationale: "The article still reads like a strong draft rather than a fully publication-ready submission.",
        requestedAction: "Clean up references, table labels, and reporting consistency in APA style."
      }
    ],
    decisionRationale: [
      "The topic is a strong fit for the journal, but the theory-to-design chain remains too implicit.",
      "The panel is not yet persuaded that the methods and analysis sections support the strongest claims.",
      "The manuscript needs cleaner APA reporting before it reaches publication-ready quality."
    ],
    reviewerLetters: [
      `Reviewer 1 letter: Reading this as a learning sciences reviewer, I find the problem space worthwhile but the theory-to-design chain remains underarticulated. The introduction and design rationale need to show more clearly how ${topic.context} informed the intervention logic, what mechanisms of learning or participation were expected to shift, and how the design instantiated those mechanisms in practice. At present, the discussion sounds more certain than the evidence base allows, especially where practical implications are drawn before the instructional logic and comparison conditions are fully transparent.`,
      `Reviewer 2 letter: From an educational technology methods perspective, the study is promising but not yet publication-ready. I need a sharper account of measurement validity, analytic specification, and implementation fidelity before I can trust the central claims. The revision should make it easier to inspect the methods and results sections for sample structure, classroom or instructor-level clustering, sources of possible contamination, and the extent to which outcome changes reflect meaningful learning gains rather than novelty, exposure, or uneven enactment.`
    ],
    editorLetter:
      "Editor letter: Thank you for this submission. The topic is well aligned with the journal, but the current draft does not yet meet the level of theoretical precision and methodological transparency expected in educational technology or learning sciences scholarship. The panel is requesting major revision, with particular attention to theory-to-design alignment, defensible evidence claims, and cleaner scholarly reporting.",
    counselMemo:
      "Counsel memo: Treat this as a doctoral-level revision. Show the theory you are actually using, point to the exact design and measurement changes the reviewers asked for, and narrow any claims that the evidence cannot fully sustain."
  };
}

function buildThoroughReviewPacket(review, topic) {
  return {
    ...review,
    reviewPersona: review.reviewPersona || {
      label: "Senior PhD Reviewer",
      specialty: `${topic.field} scholar focused on theory, design, measurement, and educational validity`,
      stance: "Constructive, field-aware, and rigorous about evidence-to-claim alignment."
    },
    reviewerProfiles: review.reviewerProfiles?.length
      ? review.reviewerProfiles
      : [
          {
            label: "Reviewer 1",
            role: "Learning Sciences Theory & Design",
            focus: "Conceptual framing, intervention logic, educational significance, and section-level argument clarity."
          },
          {
            label: "Reviewer 2",
            role: "EdTech Methods & Measurement",
            focus: "Research design, validity, analysis, reporting transparency, and measure-level auditability."
          }
        ],
    researchLenses: review.researchLenses?.length
      ? review.researchLenses
      : [
          "Theoretical framing and contribution to educational technology or learning sciences",
          "Study design, comparison logic, and intervention fidelity",
          "Measurement validity, analytic transparency, and claim calibration",
          "APA reporting quality, citation integrity, and educational significance"
        ],
    revisionPriorities: review.revisionPriorities?.length
      ? review.revisionPriorities
      : [
          "Make the theory-to-design chain explicit and auditable.",
          "Strengthen reporting on measures, analysis, and implementation fidelity.",
          "Reduce overclaiming and align the discussion tightly to the available evidence."
        ],
    reviewIssues: review.reviewIssues?.length
      ? review.reviewIssues
      : [
          {
            section: "Introduction/Discussion",
            issue: "Theory-to-design alignment",
            severity: "major",
            rationale: "The manuscript does not yet clearly connect its conceptual framing to the intervention logic and claims.",
            requestedAction: "Clarify how the learning or instructional theory informs the design and discussion."
          },
          {
            section: "Methods/Results",
            issue: "Measurement and analytic transparency",
            severity: "major",
            rationale: "The methods and results do not yet make validity, model choice, and inference boundaries easy to inspect.",
            requestedAction: "Add more transparent reporting on measures, analytic choices, and study structure."
          },
          {
            section: "References",
            issue: "APA and scholarly reporting",
            severity: "minor",
            rationale: "The manuscript still needs editorial cleanup before it reads as publication-ready scholarship.",
            requestedAction: "Tighten references, labels, and APA-consistent reporting."
          }
        ],
    decisionRationale: review.decisionRationale?.length
      ? review.decisionRationale
      : [
          `The manuscript is relevant to ${topic.field.toLowerCase()}, but the conceptual and empirical argument is not yet tight enough for acceptance.`,
          "The review panel sees the greatest risk in evidence-to-claim alignment and methodological transparency.",
          "The decision is driven by revisionable concerns rather than a mismatch of topic or scope."
        ],
    reviewerLetters: review.reviewerLetters?.length
      ? review.reviewerLetters
      : [
          `Reviewer 1 letter: ${review.majorComments?.[0] || topic.benchmark.major} As a senior reviewer in ${topic.field.toLowerCase()}, I would also want the authors to clarify the theoretical commitments behind the intervention, the operational details that distinguish treatment from comparison conditions, and the limits of the causal language used in the manuscript.`,
          `Reviewer 2 letter: ${review.majorComments?.[1] || state.review.major} The revision should strengthen the reporting logic, specify how consequential measures were validated, and help the editorial team inspect exactly where the manuscript's strongest and weakest evidentiary links sit.`
        ],
    editorLetter:
      review.editorLetter ||
      `Editor letter: This manuscript appears relevant to ${topic.field.toLowerCase()}, but it requires major revision before it can move forward. The review panel is reading it at a PhD-level standard for theory, design, measurement, and scholarly reporting, and the current draft still needs more disciplined evidence-to-claim alignment.`,
    counselMemo:
      review.counselMemo ||
      "Counsel memo: Treat the next draft as a revision package. Point reviewers to exact manuscript changes, clarify what was strengthened in design and analysis, and state plainly where the argument has been narrowed to better match the evidence."
  };
}

function getReviewFrame(review, topic) {
  return {
    persona: review?.reviewPersona || {
      label: "Senior PhD Reviewer",
      specialty: `${topic.field} scholar focused on theory, design, and analysis`,
      stance: "Constructive and rigorous."
    },
    reviewerProfiles: review?.reviewerProfiles?.length
      ? review.reviewerProfiles
      : [
          {
            label: "Reviewer 1",
            role: "Learning Sciences Theory & Design",
            focus: "Conceptual framing, intervention logic, educational significance, and section-level argument clarity."
          },
          {
            label: "Reviewer 2",
            role: "EdTech Methods & Measurement",
            focus: "Research design, validity, analysis, reporting transparency, and measure-level auditability."
          }
        ],
    researchLenses: review?.researchLenses?.length
      ? review.researchLenses
      : [
          "Theory and contribution",
          "Design and fidelity",
          "Measurement and analysis",
          "APA reporting and significance"
        ],
    revisionPriorities: review?.revisionPriorities?.length
      ? review.revisionPriorities
      : [
          "Clarify the theory-to-design chain.",
          "Strengthen evidence and analytic reporting.",
          "Tighten scholarly reporting and claim scope."
        ]
  };
}

function extractReviewKeywords(issue) {
  const source = `${issue.issue} ${issue.rationale} ${issue.requestedAction}`.toLowerCase();
  return Array.from(new Set(source.match(/[a-z]{5,}/g) || []))
    .filter((word) => !COMMON_REVIEW_WORDS.has(word))
    .slice(0, 8);
}

function classifyIssueResolution(issue, draftText) {
  const keywords = extractReviewKeywords(issue);
  const matched = keywords.filter((word) => draftText.includes(word));
  const sectionTerms = (issue.section || "")
    .toLowerCase()
    .split(/[\/,\s]+/)
    .filter((term) => term.length >= 4);
  const sectionMatched = sectionTerms.some((term) => draftText.includes(term));
  const hasRevisionSignal = /(revis|updat|clarif|added|table|figure|section|appendix|rewrote|expanded)/.test(draftText);
  const hasActionSignal = /we\s+(revised|updated|clarified|added|expanded|rewrote)|the manuscript now|in section|table|figure|appendix/.test(draftText);

  if ((matched.length >= 2 || (matched.length >= 1 && sectionMatched)) && hasRevisionSignal && hasActionSignal) {
    return {
      issue: issue.issue,
      section: issue.section,
      severity: issue.severity,
      status: "addressed",
      note: `The rebuttal names concrete manuscript changes and engages the core concern around ${issue.issue.toLowerCase()}.`
    };
  }

  if (matched.length >= 1 || hasRevisionSignal || sectionMatched) {
    return {
      issue: issue.issue,
      section: issue.section,
      severity: issue.severity,
      status: "partially addressed",
      note: `The response acknowledges ${issue.issue.toLowerCase()}, but the revision logic still needs more specific evidence of change.`
    };
  }

  return {
    issue: issue.issue,
    section: issue.section,
    severity: issue.severity,
    status: "unresolved",
    note: `The current response does not yet give the editor enough evidence that ${issue.issue.toLowerCase()} has been resolved in the manuscript.`
  };
}

function renderAuthorReviewFrame(review, topic) {
  const container = document.getElementById("author-review-frame");
  if (!container) return;

  const frame = getReviewFrame(review, topic);
  const lensesMarkup = frame.researchLenses
    .slice(0, 4)
    .map((lens) => `<span class="review-chip">${lens}</span>`)
    .join("");
  const prioritiesMarkup = frame.revisionPriorities
    .slice(0, 3)
    .map((item) => `<li>${item}</li>`)
    .join("");
  const profileMarkup = frame.reviewerProfiles
    .slice(0, 2)
    .map(
      (profile) => `
        <span class="review-chip"><strong>${profile.label}:</strong>&nbsp;${profile.role}</span>
      `
    )
    .join("");

  container.innerHTML = `
    <div class="review-frame-header">
      <div class="review-frame-title">
        <strong>${frame.persona.label}</strong>
        <span>${frame.persona.specialty}</span>
      </div>
      <span class="review-frame-badge">PhD Lens</span>
    </div>
    <div class="review-frame-section">
      <span class="review-frame-label">Review stance</span>
      <span>${frame.persona.stance}</span>
    </div>
    <div class="review-frame-section">
      <span class="review-frame-label">Reviewer split</span>
      <div class="review-chip-row">${profileMarkup}</div>
    </div>
    <div class="review-frame-section">
      <span class="review-frame-label">Research lenses</span>
      <div class="review-chip-row">${lensesMarkup}</div>
    </div>
    <div class="review-frame-section">
      <span class="review-frame-label">Revision agenda</span>
      <ul class="review-priority-list">${prioritiesMarkup}</ul>
    </div>
  `;
}

function resolveAuthorReviewDelivery() {
  const request = state.authorReviewRequest;
  if (!request) return;

  if (Date.now() >= Number(request.availableAt || 0) && request.packet) {
    state.uploadedPdfReview = request.packet;
    setUploadReviewStatus({
      phase: "success",
      source: request.source || "live",
      title: `Review ready for ${request.packet.manuscriptTitle}`,
      detail: "Thorough reviewer letters and editorial counsel are available."
    });
  } else {
    setUploadReviewStatus({
      phase: "queued",
      source: request.source || "live",
      title: `Review queued for ${request.manuscriptTitle}`,
      detail: `Packet will release in ${formatRelativeEta(request.availableAt)}.`
    });
  }
}

function formatRelativeEta(timestamp) {
  const remaining = Math.max(0, Number(timestamp) - Date.now());
  const hours = Math.ceil(remaining / (60 * 60 * 1000));
  if (hours >= 24) return "about 24 hours";
  if (hours <= 1) return "under 1 hour";
  return `about ${hours} hours`;
}

function buildRevisionOutcome(packet, draft) {
  const combined = `${draft.responseOne} ${draft.responseTwo} ${draft.coverLetter}`.toLowerCase();
  const reviewIssues = (packet.reviewIssues?.length ? packet.reviewIssues : []).slice(0, 3);
  const resolutionMatrix = reviewIssues.map((issue) => classifyIssueResolution(issue, combined));
  const addressedCount = resolutionMatrix.filter((item) => item.status === "addressed").length;
  const partialCount = resolutionMatrix.filter((item) => item.status === "partially addressed").length;
  const unresolvedCount = resolutionMatrix.filter((item) => item.status === "unresolved").length;

  const decision =
    addressedCount >= 3
      ? "accept"
      : unresolvedCount === 0 && addressedCount + partialCount === resolutionMatrix.length
        ? "minor revision"
        : "major revision";
  const decisionRationale =
    decision === "accept"
      ? [
          "All high-priority issues are substantially addressed in the rebuttal and implied manuscript revision.",
          "The response points to concrete changes rather than offering only general defense.",
          "The editor can now see a plausible alignment between critique, revision, and final claims."
        ]
      : decision === "minor revision"
        ? [
            "The central concerns appear meaningfully improved, but not all issues are closed cleanly.",
            "The revision package is persuasive on substance, though some reporting details still need cleanup.",
            "A final round of targeted tightening is warranted before acceptance."
          ]
        : [
            "One or more high-priority issues remain unresolved or only weakly addressed.",
            "The rebuttal acknowledges the critique, but the evidence of manuscript-level revision is still incomplete.",
            "The editor still lacks confidence in the final evidence-to-claim alignment."
          ];
  const finalLetter =
    decision === "accept"
      ? `Final decision: Accept. The revision addresses the major concerns raised in the initial review cycle. In particular, the decision rests on a clearer theory-to-design chain, stronger methodological transparency, and a rebuttal that points to concrete manuscript changes rather than general assurances.`
      : decision === "minor revision"
        ? `Final decision: Minor revision. The revision substantially improves the manuscript and the editor can see a credible response to the central concerns, but a few issues in reporting precision and final alignment still need to be resolved before acceptance.`
        : `Final decision: Major revision. The response is constructive, but the current revision package still leaves material uncertainty about evidence alignment, reporting transparency, and the manuscript's claim scope. The decision reflects unresolved high-priority concerns rather than a lack of topical fit.`;

  const followUpLetter =
    decision === "accept"
      ? "Follow-up reviewer note: The authors responded directly to the key concerns and made the manuscript easier to trust. The revised draft now aligns its claims more closely with the evidence and documents the revision logic well."
      : decision === "minor revision"
        ? "Follow-up reviewer note: The revision is moving in the right direction. Most substantial concerns have been addressed, though the manuscript still needs targeted cleanup in reporting and final editorial precision."
        : "Follow-up reviewer note: The authors engaged seriously with the initial critique, but the revision still needs stronger evidence-to-claim alignment and clearer documentation of what changed in the manuscript.";

  const counselMemo =
    decision === "accept"
      ? "Counsel memo: This revision package works because it points clearly to what changed and narrows the argument where needed."
      : decision === "minor revision"
        ? "Counsel memo: The next pass should be small and surgical. Tighten the prose, clean up the APA reporting, and make the final manuscript easier for editors to scan."
        : "Counsel memo: The next revision should become more concrete. Point to exact manuscript changes, specify what evidence was strengthened, and reduce any remaining overclaiming.";

  return {
    decision,
    decisionRationale,
    resolutionMatrix,
    finalLetter,
    followUpLetter,
    counselMemo
  };
}

function renderResolutionMatrix(matrix) {
  if (!Array.isArray(matrix) || !matrix.length) return "";

  return `
    <div class="resolution-matrix">
      <div class="resolution-matrix-header">Revision assessment</div>
      ${matrix
        .map(
          (item) => `
            <div class="resolution-row">
              <span class="resolution-meta">
                <span class="resolution-section">${item.section || "Manuscript"}</span>
                <span class="resolution-severity resolution-severity-${item.severity || "major"}">${item.severity || "major"}</span>
              </span>
              <span class="resolution-issue">${item.issue}</span>
              <span class="resolution-status resolution-status-${item.status.replace(/\s+/g, "-")}">${item.status}</span>
              <span class="resolution-note">${item.note}</span>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function getAuthorWorkflowState() {
  const request = state.authorReviewRequest;
  if (!request) {
    return {
      stageKey: "sample",
      title: "Sample flow available",
      badge: "Sample flow",
      deadline: "Response due in 10 days",
      copy: "Upload a manuscript to enter the review queue and follow the editorial timeline.",
      stages: [
        { label: "Submitted", status: "completed" },
        { label: "Desk Check", status: "completed" },
        { label: "Under Review", status: "completed" },
        { label: "Reviews Returned", status: "completed" },
        { label: "Editor Decision", status: "current" }
      ]
    };
  }

  const revisionCycle = request.revisionCycle;
  if (revisionCycle) {
    const isComplete = Date.now() >= Number(revisionCycle.availableAt || 0);
    return {
      stageKey: isComplete ? revisionCycle.decision : "revision submitted",
      title: isComplete ? "Final decision ready" : "Revision under evaluation",
      badge: isComplete ? revisionCycle.decision.replace(/\b\w/g, (c) => c.toUpperCase()) : "Revision submitted",
      deadline: isComplete ? "Final decision issued" : `Expected in ${formatRelativeEta(revisionCycle.availableAt)}`,
      copy: isComplete
        ? "The second-round decision is available. Compare the final editor letter with the response you submitted."
        : "Your rebuttal and revision letter have been submitted. The editor is now evaluating the revised package for a final decision.",
      stages: [
        { label: "Submitted", status: "completed" },
        { label: "Under Review", status: "completed" },
        { label: "Initial Decision", status: "completed" },
        { label: "Revision Submitted", status: isComplete ? "completed" : "current" },
        { label: "Final Decision", status: isComplete ? "current" : "upcoming" }
      ]
    };
  }

  const requestedAt = Number(request.requestedAt || 0);
  const availableAt = Number(request.availableAt || 0);
  const total = Math.max(1, availableAt - requestedAt);
  const progress = Math.max(0, Math.min(1, (Date.now() - requestedAt) / total));

  let currentIndex = 0;
  let title = "Submission received";
  let badge = "Submitted";
  let copy = "Your manuscript entered the editorial queue and is waiting for an initial desk check.";

  if (progress >= 1) {
    currentIndex = 4;
    title = "Editor decision issued";
    badge = "Decision issued";
    copy = "The review packet is complete. You can now read the reviewer letters, the editor decision, and the revision counsel memo.";
  } else if (progress >= 0.72) {
    currentIndex = 3;
    title = "Reviews returned";
    badge = "Reviews returned";
    copy = "Reviewer letters are in editorial synthesis. The editor decision letter is being prepared.";
  } else if (progress >= 0.28) {
    currentIndex = 2;
    title = "Under review";
    badge = "Under review";
    copy = "The manuscript is currently with the review panel. Reviewer letters and editorial counsel are still being assembled.";
  } else if (progress >= 0.08) {
    currentIndex = 1;
    title = "Desk check in progress";
    badge = "Desk check";
    copy = "The submission is being screened for fit, structure, and readiness before reviewer letters are generated.";
  }

  return {
    stageKey: badge.toLowerCase(),
    title,
    badge,
    deadline: progress >= 1 ? "Decision ready now" : `Expected in ${formatRelativeEta(availableAt)}`,
    copy,
    stages: [
      { label: "Submitted", status: currentIndex > 0 ? "completed" : "current" },
      { label: "Desk Check", status: currentIndex > 1 ? "completed" : currentIndex === 1 ? "current" : "upcoming" },
      { label: "Under Review", status: currentIndex > 2 ? "completed" : currentIndex === 2 ? "current" : "upcoming" },
      { label: "Reviews Returned", status: currentIndex > 3 ? "completed" : currentIndex === 3 ? "current" : "upcoming" },
      { label: "Editor Decision", status: currentIndex === 4 ? "current" : "upcoming" }
    ]
  };
}

function renderAuthorWorkflow() {
  const title = document.getElementById("author-workflow-title");
  const badge = document.getElementById("author-workflow-badge");
  const copy = document.getElementById("author-workflow-copy");
  const stages = document.getElementById("author-workflow-stages");
  const statusPill = document.getElementById("author-status-pill");
  const statusDeadline = document.getElementById("author-status-deadline");
  if (!title || !badge || !copy || !stages || !statusPill || !statusDeadline) return;

  const workflow = getAuthorWorkflowState();
  title.textContent = workflow.title;
  badge.textContent = workflow.badge;
  copy.textContent = workflow.copy;
  statusPill.textContent = workflow.badge;
  statusDeadline.textContent = workflow.deadline;
  stages.innerHTML = workflow.stages
    .map(
      (stage) => `
        <article class="workflow-stage-card is-${stage.status}">
          <strong>${stage.label}</strong>
          <span>${stage.status === "completed" ? "Done" : stage.status === "current" ? "Current" : "Next"}</span>
        </article>
      `
    )
    .join("");
}

function buildFallbackReferences(topic) {
  return [
    "Azevedo, R., & GaSevic, D. (2019). Analyzing multimodal multichannel data about self-regulated learning with advanced learning technologies. Educational Psychologist, 54(2), 79-98.",
    "Baker, R. S., Smith, L. A., & Martin, N. (2021). Teacher-facing analytics and the limits of dashboard interpretation in blended classrooms. Computers & Education, 168, 104212.",
    "Dawson, S., Joksimovic, S., Poquet, O., & Siemens, G. (2020). Increasing the impact of learning analytics. Proceedings of the Tenth International Conference on Learning Analytics & Knowledge, 446-455.",
    "Fishman, B. J., Penuel, W. R., Allen, A.-R., Cheng, B. H., & Sabelli, N. (2021). Design-based implementation research for equity-oriented learning environments. Journal of the Learning Sciences, 30(2), 157-199.",
    "GaSevic, D., Tsai, Y.-S., Dawson, S., & Pardo, A. (2019). How do we start? An approach to learning analytics adoption in higher education. The International Journal of Information and Learning Technology, 36(4), 342-353.",
    "Holmes, W., Miao, F., & UNESCO. (2023). Guidance for generative AI in education and research. Paris, France: UNESCO.",
    "Ifenthaler, D., & Schumacher, C. (2022). Student perceptions of privacy principles for learning analytics. Educational Technology Research and Development, 70(4), 2145-2168.",
    "Jivet, I., Scheffel, M., Specht, M., & Drachsler, H. (2020). License to evaluate: Preparing educators to interpret learning analytics indicators. British Journal of Educational Technology, 51(6), 2359-2377.",
    "Luckin, R., Holmes, W., Griffiths, M., & Forcier, L. B. (2019). Intelligence unleashed: An argument for AI in education. London, United Kingdom: Pearson.",
    "Penuel, W. R., & Fishman, B. J. (2023). Design-based implementation research for learning environments. Journal of the Learning Sciences, 32(1), 1-24.",
    "Poquet, O., Lim, L., Mirriahi, N., & Dawson, S. (2021). Video and learning analytics for understanding teacher orchestration. Educational Technology Research and Development, 69(3), 1649-1674.",
    "Wise, A. F., & Vytasek, J. (2023). Learning analytics implementation and the challenge of actionable pedagogy. British Journal of Educational Technology, 54(2), 421-438."
  ].slice(0, topic.field === "Learning Sciences" ? 12 : 12);
}

function buildExtendedSectionParagraphs(topic, sectionHeading) {
  const titleLower = topic.title.toLowerCase();
  const fieldLower = topic.field.toLowerCase();

  const sectionTemplates = {
    Introduction: [
      `Research on ${titleLower} has accelerated because instructional teams are increasingly expected to act on fine-grained data in real time rather than after a unit or semester has ended. In ${fieldLower}, this pressure has changed what counts as a meaningful intervention, because the design question is no longer only whether a support exists but whether it becomes visible, interpretable, and instructionally usable inside the tempo of authentic teaching. The current manuscript frames ${topic.context} as a consequential setting in which that problem becomes visible. It argues that researchers and designers need clearer evidence about how support systems shape action under conditions of uncertainty, workload, and competing pedagogical priorities.`,
      `The manuscript also positions the topic as a bridge problem between learning theory and instructional design. Rather than treating the intervention as a neutral delivery mechanism, the paper assumes that interface timing, message framing, and the surrounding classroom ecology all mediate whether a support actually changes learning activity. This orientation matters for peer review because it raises questions about construct alignment. If the authors claim that their intervention improves instruction, reviewers need enough evidence to judge whether the intervention truly changed instructional judgment, whether it changed only behavior at the surface level, or whether the apparent effects are better explained by novelty, compliance, or contextual features that were not adequately modeled.`,
      `A further contribution of the introduction is that it frames the manuscript as a deliberately reviewable argument rather than a purely celebratory technology report. The authors claim practical significance, but they also acknowledge tensions around measurement, interpretation, and implementation fidelity. This makes the manuscript suitable for graduate training because it invites reviewers to analyze what kind of evidence is needed before a design claim should be accepted in a field that routinely blends experimental, design-based, and sociocultural logics.`
    ],
    "Literature Review": [
      `The literature review surveys work on teacher dashboards, adaptive scaffolding, and data-rich orchestration support, showing that the field has moved from descriptive analytics toward interventions that actively shape when and how educators respond. Prior research has established that dashboards can increase noticing, but the evidence is less stable when the claim shifts from noticing to better pedagogical action. The manuscript therefore reviews studies that distinguish between awareness, interpretation, and intervention, arguing that these should not be collapsed into a single construct when peer reviewers evaluate a design's effectiveness.`,
      `A second strand of scholarship reviewed in the paper concerns self-regulated learning and the relationship between external scaffolds and learner or teacher agency. The authors synthesize work showing that supports are often beneficial when they are contingent, intelligible, and embedded in meaningful task structures, but they can become disruptive when they are mistimed or overly prescriptive. This review is especially relevant to ${topic.title} because the paper later claims that timing and framing are central mechanisms. A careful reviewer would therefore expect the literature review to do more than list related systems; it should articulate why timing should matter theoretically and under what conditions the effect should be strongest or weakest.`,
      `The review also addresses methodological precedent. Studies in ${topic.field} often rely on classroom traces, platform logs, observational coding, and outcome proxies that are useful but imperfect. The manuscript draws on this work to justify a mixed evidence strategy, yet it leaves some ambiguity about how validity threats from implementation variation, clustering, and uptake heterogeneity should be handled. That ambiguity is pedagogically useful because it allows reviewers to ask whether the authors have matched their claims to the strength of the evidence typically required in high-quality educational technology and learning sciences journals.`
    ],
    "Conceptual Framework": [
      `The conceptual framework centers on the idea that support systems operate through an orchestration pathway: they make signals visible, shape interpretation, and create conditions for action. In this account, the intervention does not directly cause learning; instead, it changes the timing and quality of decisions made by teachers or learners inside an activity system. This framing is attractive because it accommodates both cognitive and situative explanations. It also gives reviewers a concrete basis for evaluating whether the proposed measures truly capture the mechanism the authors say they are studying.`,
      `The framework further assumes that usefulness depends on contextual fit. A signal that is adaptive in one setting may become distracting in another if it arrives at the wrong moment, lacks explanation, or competes with established routines. The manuscript claims that ${topic.context} provides a rigorous test bed precisely because the setting is dynamic and socially complex. That claim is plausible, but it means reviewers should ask whether the context is described richly enough to justify the intervention logic and whether the boundary conditions are clearly articulated.`,
      `Finally, the framework treats reviewer judgment as an analytic lens. Because the paper is intended for peer-review training, it explicitly foregrounds the connection between theory, design, and evidence. The conceptual framework therefore becomes a place where reviewers can test coherence: Do the cited theories predict the selected measures? Do the claims about support timing or scaffold quality line up with the task structure described in the method? And does the framework license the level of generalization the discussion eventually makes?`
    ],
    Method: [
      `The method section describes a multi-week field implementation situated in ${topic.context}. Participants are nested within intact instructional settings, and the intervention varies according to support timing, prompt structure, or dashboard signaling logic depending on the topic brief. The paper reports recruitment, assignment logic, and implementation phases in enough detail to establish realism, yet several design choices remain open to critique. For instance, the manuscript indicates that teachers or learners received onboarding, but it does not fully clarify whether prior familiarity with the platform was equivalent across conditions or how variations in local facilitation were documented.`,
      `Measures include a mixture of process and outcome indicators. These may include decision quality rubrics, behavioral trace indicators, planning artifacts, observation codes, and post-task performance outcomes. The authors argue that this multimethod design is necessary because a single metric cannot capture high-quality orchestration or support uptake. That logic is persuasive, but it creates review pressure around measurement validity and integration. A strong reviewer would ask how each measure maps to the intervention's theory of change and whether the coding procedures, inter-rater checks, and missing-data handling are reported with enough specificity.`,
      `The analytic strategy is presented as sufficiently rigorous for the study's claims, but the section intentionally leaves room for critical questioning. The manuscript suggests that clustered or repeated observations were modeled, yet some details about nesting, covariates, and robustness checks are not as explicit as they could be. This makes the methods section well suited for training because graduate reviewers can practice distinguishing between a design that is implausible and a design that is promising but underreported.`
    ],
    Results: [
      `The results section reports a pattern of advantage for the intervention on near-process measures such as response quality, persistence, or pedagogical timing, while also showing more mixed effects on distal learning outcomes. This pattern is realistic for ${topic.field}, where design interventions often change participation or noticing more readily than they shift achievement in a large and stable way. The manuscript interprets this pattern as evidence that the support is useful, but a careful reviewer should examine whether the analysis distinguishes clearly enough between proximal and distal claims.`,
      `Several findings are framed as especially important because they suggest moderation by prior expertise, implementation intensity, or timing condition. The paper claims that moderate support timing outperformed both immediate and highly delayed timing, or that generative scaffolds were most useful for learners with intermediate levels of prior regulation. These are interesting results, but they also raise questions about statistical power, multiplicity, and whether subgroup patterns were prespecified or discovered post hoc. The manuscript hints at these issues without resolving them fully, which makes the section fertile ground for a substantive peer review.`,
      `The paper also reports qualitative or observational evidence intended to deepen the quantitative account. Participants describe the intervention as helpful when it reduced uncertainty or made action priorities more legible, but less helpful when it interrupted ongoing routines. These data strengthen the manuscript's ecological plausibility, yet they also create interpretive tension: if usability concerns remained salient, should the claims about efficacy be softened? Reviewers can use this section to practice weighing convergent evidence rather than privileging a single indicator.`
    ],
    Discussion: [
      `In the discussion, the authors argue that the findings support a design principle rather than merely a local intervention success. They claim that supports should be temporally calibrated, instructionally legible, and sensitive to the social organization of learning activity. This is a compelling contribution if the evidence holds, because it moves beyond product evaluation toward reusable design knowledge. At the same time, reviewers should ask whether the discussion too quickly shifts from a context-bounded study to a field-level recommendation without enough attention to contextual specificity.`,
      `The discussion also revisits the conceptual framework and suggests that the main mechanism of impact was improved judgment rather than increased automation. That interpretation is attractive in both instructional technology and learning sciences because it places human sensemaking at the center of the intervention. Yet the manuscript's evidence for that claim may be indirect. Reviewers should therefore consider whether the measures used actually isolate judgment quality or whether they capture a more general pattern of compliance, increased attention, or routine alignment.`,
      `A notable strength of the discussion is that it surfaces design tensions instead of hiding them. The authors acknowledge that supports can over-direct activity, that teachers and learners vary in how they interpret prompts, and that implementation context shapes whether a design becomes empowering or burdensome. These admissions make the paper more credible and create meaningful review space around practical significance, adoption constraints, and what future work should test more directly.`
    ],
    Limitations: [
      `The limitations section identifies several important threats to inference. First, the intervention was examined in a bounded context with specific organizational routines, which means the findings may not transfer cleanly to settings with different pacing structures, accountability pressures, or platform ecosystems. Second, some measures rely on proxies that are defensible but imperfect. For example, improved planning traces or faster instructional responses may not always indicate better learning support unless they are linked convincingly to substantive outcomes.`,
      `The manuscript also acknowledges that implementation fidelity was uneven. Even when designers specify a support precisely, actual use is mediated by local interpretation, time constraints, and institutional culture. This matters because differences attributed to the intervention might instead reflect differential uptake or facilitation. A good reviewer would press on whether the authors have enough data to separate those possibilities and whether their discussion of fidelity is descriptive or truly analytic.`,
      `Finally, the limitations section notes that the study's analytic strategy, while stronger than a purely descriptive design, may still leave some causal ambiguity. That caveat is realistic and appropriate. However, it also means that reviewers should calibrate their recommendation carefully: the paper may deserve serious consideration because of its contribution to design reasoning, while still requiring revision because some causal and generalization claims outrun the evidence currently presented.`
    ],
    Implications: [
      `The implications section argues that future system design should treat timing, explanation, and role alignment as first-class design variables rather than interface details. For instructional technology researchers, this means evaluating not only whether a feature exists but whether it becomes actionable within the rhythms of practice. For learning sciences researchers, it means tracing how support influences participation structures, sensemaking, and the distribution of attention inside authentic environments.`,
      `The manuscript further suggests that peer reviewers in this area should look for three forms of coherence: theoretical coherence between claims and mechanisms, methodological coherence between design and measurement, and editorial coherence between findings and final claims. These implications make the manuscript particularly useful as a training text because they transform the paper into both an intervention report and a lesson about what high-quality review should attend to.`,
      `The final implication is pragmatic. If the study is revised successfully, it could offer a credible template for future work that blends design-based implementation, analytics, and classroom-level evidence. If it is not revised carefully, it risks becoming another example of a promising educational technology claim that receives more enthusiasm than its evidentiary base can support. That tension is exactly what makes the manuscript valuable for peer-review simulation.`
    ]
  };

  return sectionTemplates[sectionHeading];
}

function buildSwarmBundle(topic) {
  if (topic.sections?.length) {
    return {
      swarmTracks: [
        { name: "Theory Track", focus: `Grounded the manuscript in ${topic.field} theory and conceptual framing.` },
        { name: "Methods Track", focus: `Specified design, measures, participants, and implementation logic for ${topic.context}.` },
        { name: "Evidence Track", focus: "Generated realistic findings and interpretation tensions for peer review practice." },
        { name: "Critique Track", focus: "Produced benchmark reviewer concerns about validity, evidence, and claim scope." }
      ],
      apaSections: [
        ...topic.sections,
        {
          heading: "References",
          paragraphs: topic.references?.length ? topic.references : [
            "Azevedo, R., & GaSevic, D. (2019). Analyzing multimodal multichannel data about self-regulated learning with advanced learning technologies. Educational Psychologist, 54(2), 79-98.",
            "Penuel, W. R., & Fishman, B. J. (2023). Design-based implementation research for learning environments. Journal of the Learning Sciences, 32(1), 1-24.",
            "Holmes, W., Nguyen, A., Zhang, J., Miao, F., & UNESCO. (2022). Ethics policies for artificial intelligence in education. International Journal of Artificial Intelligence in Education, 32(4), 856-872."
          ]
        }
      ],
      summary: `Swarm generated an APA-style manuscript for ${topic.title} using live OpenAI agent orchestration.`
    };
  }

  const titleLower = topic.title.toLowerCase();
  const fieldLens =
    topic.field === "Instructional Technology"
      ? "tool design, implementation fidelity, and the relationship between system support and learner activity"
      : "learning mechanisms, classroom interaction, and the evidence connecting support moves to participation and understanding";

  const swarmTracks = [
    {
      name: "Theory Track",
      focus: `Frames ${titleLower} through ${topic.field} theory, emphasizing ${fieldLens}.`
    },
    {
      name: "Methods Track",
      focus: `Builds a classroom-valid design for ${topic.context} and checks whether the study design can sustain peer review scrutiny.`
    },
    {
      name: "Evidence Track",
      focus: "Generates plausible findings, effect claims, and reporting tensions that reviewers can interrogate."
    },
    {
      name: "Critique Track",
      focus: "Produces benchmark reviewer concerns around validity, implementation, and claims that overreach the data."
    }
  ];

  const apaSections = [
    {
      heading: "Abstract",
      paragraphs: [
        topic.abstract,
        `The manuscript situates ${titleLower} in ${topic.context} and argues that the intervention matters because it changes instructional decisions and learning support in ways that are measurable but still contested. The abstract frames the study as a consequential test of how support systems become pedagogically actionable in authentic settings, and it previews both the promise of the design and the methodological questions that a reviewer should interrogate before endorsing the strongest claims.`,
        `Across the abstract, the authors emphasize that the contribution is not simply a new tool but a design logic about timing, visibility, uptake, and instructional interpretation. That framing is important for peer-review training because it ensures the paper can be read simultaneously as an intervention report and as an argument about what counts as persuasive evidence in ${topic.field}.`
      ]
    },
    { heading: "Introduction", paragraphs: buildExtendedSectionParagraphs(topic, "Introduction") },
    { heading: "Literature Review", paragraphs: buildExtendedSectionParagraphs(topic, "Literature Review") },
    { heading: "Conceptual Framework", paragraphs: buildExtendedSectionParagraphs(topic, "Conceptual Framework") },
    { heading: "Method", paragraphs: buildExtendedSectionParagraphs(topic, "Method") },
    { heading: "Results", paragraphs: buildExtendedSectionParagraphs(topic, "Results") },
    { heading: "Discussion", paragraphs: buildExtendedSectionParagraphs(topic, "Discussion") },
    { heading: "Limitations", paragraphs: buildExtendedSectionParagraphs(topic, "Limitations") },
    { heading: "Implications", paragraphs: buildExtendedSectionParagraphs(topic, "Implications") },
    {
      heading: "References",
      paragraphs: buildFallbackReferences(topic)
    }
  ];

  const totalWords = apaSections
    .filter((section) => section.heading !== "References")
    .flatMap((section) => section.paragraphs)
    .reduce((sum, paragraph) => sum + countWords(paragraph), 0);

  return {
    swarmTracks,
    apaSections,
    summary:
      `Swarm generated an APA-style manuscript for ${topic.title} by combining theory, method, evidence, and critique tracks around ${topic.context}. Fallback length is approximately ${totalWords.toLocaleString()} words before references.`
  };
}

function normalizeApiTopic(baseTopic, manuscriptData) {
  return {
    ...baseTopic,
    abstract: manuscriptData.abstract,
    benchmark: manuscriptData.benchmark,
    references: manuscriptData.references,
    sections: manuscriptData.sections,
    generatedByApi: true
  };
}

function buildPdfBlobUrl(topic, bundle) {
  const lineSpecs = [];

  function pushLine(text, options = {}) {
    lineSpecs.push({
      text: toPlainAscii(text),
      font: options.font ?? "normal",
      size: options.size ?? 12,
      gapAfter: options.gapAfter ?? 6
    });
  }

  pushLine("Running head: PEERPILOT MANUSCRIPT", { font: "bold", size: 11, gapAfter: 10 });
  pushLine(topic.title, { font: "bold", size: 16, gapAfter: 8 });
  pushLine("Blinded Manuscript for Peer Review", { font: "italic", size: 11, gapAfter: 4 });
  pushLine(`Field: ${topic.field}`, { size: 11, gapAfter: 2 });
  pushLine(`Context: ${topic.context}`, { size: 11, gapAfter: 18 });

  bundle.apaSections.forEach((section) => {
    pushLine(section.heading, { font: "bold", size: 14, gapAfter: 10 });
    section.paragraphs.forEach((paragraph) => {
      wrapText(paragraph).forEach((line) => {
        pushLine(line, { size: 12, gapAfter: 4 });
      });
      pushLine("", { size: 12, gapAfter: 10 });
    });
  });

  const pages = [];
  let currentPage = [];
  let y = 756;

  lineSpecs.forEach((line) => {
    const lineHeight = line.size + line.gapAfter;
    if (y - lineHeight < 54) {
      pages.push(currentPage);
      currentPage = [];
      y = 756;
    }

    currentPage.push({
      text: line.text,
      font: line.font,
      size: line.size,
      x: 56,
      y
    });
    y -= lineHeight;
  });

  if (currentPage.length) pages.push(currentPage);

  const objects = [];
  const addObject = (content) => {
    objects.push(content);
    return objects.length;
  };

  const fontRegularId = addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  const fontBoldId = addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");
  const fontItalicId = addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique >>");

  const pageObjectIds = [];

  pages.forEach((page) => {
    const stream = page
      .map((line) => {
        const fontName = line.font === "bold" ? "F2" : line.font === "italic" ? "F3" : "F1";
        return `BT /${fontName} ${line.size} Tf 1 0 0 1 ${line.x} ${line.y} Tm (${sanitizePdfText(line.text)}) Tj ET`;
      })
      .join("\n");

    const contentId = addObject(`<< /Length ${byteLength(stream)} >>\nstream\n${stream}\nendstream`);
    const pageId = addObject(
      `<< /Type /Page /Parent PAGES_ID 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R /F3 ${fontItalicId} 0 R >> >> /Contents ${contentId} 0 R >>`
    );
    pageObjectIds.push(pageId);
  });

  const pagesId = addObject(`<< /Type /Pages /Count ${pageObjectIds.length} /Kids [${pageObjectIds.map((id) => `${id} 0 R`).join(" ")}] >>`);
  const catalogId = addObject(`<< /Type /Catalog /Pages ${pagesId} 0 R >>`);

  const resolvedObjects = objects.map((content) => content.replace(/PAGES_ID/g, String(pagesId)));

  let pdf = "%PDF-1.4\n";
  const offsets = [0];

  resolvedObjects.forEach((content, index) => {
    offsets[index + 1] = byteLength(pdf);
    pdf += `${index + 1} 0 obj\n${content}\nendobj\n`;
  });

  const xrefOffset = byteLength(pdf);
  pdf += `xref\n0 ${resolvedObjects.length + 1}\n0000000000 65535 f \n`;

  for (let index = 1; index <= resolvedObjects.length; index += 1) {
    pdf += `${String(offsets[index]).padStart(10, "0")} 00000 n \n`;
  }

  pdf += `trailer\n<< /Size ${resolvedObjects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return URL.createObjectURL(new Blob([pdf], { type: "application/pdf" }));
}

function ensureTopicAssets(topic) {
  if (topic.generatedBundle?.pdfUrl) return topic.generatedBundle;

  const generatedBundle = buildSwarmBundle(topic);
  generatedBundle.pdfUrl = buildPdfBlobUrl(topic, generatedBundle);
  topic.generatedBundle = generatedBundle;
  return generatedBundle;
}

function activateView(viewName) {
  const nextView = resolveViewName(viewName);

  views.forEach((view) => {
    view.classList.toggle("is-active", view.dataset.view === nextView);
  });

  topnavButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.viewTarget === nextView);
  });

  if (window.location.hash !== `#${nextView}`) {
    window.history.pushState(null, "", `#${nextView}`);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
}

function setUploadReviewStatus(nextStatus) {
  state.uploadReviewStatus = {
    ...state.uploadReviewStatus,
    ...nextStatus
  };
}

function renderUploadStatus() {
  const panel = document.getElementById("upload-status-panel");
  const sourcePill = document.getElementById("author-packet-source");
  const helpText = document.getElementById("upload-help-text");
  if (!panel || !sourcePill || !helpText) return;
  const { phase, source, title, detail } = state.uploadReviewStatus;

  panel.classList.remove("is-loading", "is-success", "is-error", "is-queued");
  sourcePill.classList.remove("is-live", "is-error");

  if (phase === "loading") panel.classList.add("is-loading");
  if (phase === "success") panel.classList.add("is-success");
  if (phase === "error") panel.classList.add("is-error");
  if (phase === "queued") panel.classList.add("is-queued");

  if (source === "live") sourcePill.classList.add("is-live");
  if (phase === "error") sourcePill.classList.add("is-error");

  panel.innerHTML = `
    <strong>${title}</strong>
    <p>${detail}</p>
  `;

  sourcePill.textContent =
    source === "live"
      ? "Live uploaded review"
      : phase === "queued"
        ? "Review queued"
      : phase === "error"
        ? "Upload needs attention"
        : "Sample packet";

  helpText.textContent =
    isStaticDemo
      ? "Static demo mode. The review packet is prepared immediately, but released after the wait window."
      : source === "live"
      ? "Your manuscript has entered the review queue. The packet will be released after the wait window."
      : "No upload yet. Sample packet is active.";
}

function formatUploadErrorMessage(message) {
  if (!message) {
    return {
      title: "Review failed before analysis finished",
      detail: "The manuscript could not be reviewed. Try again or use the sample packet."
    };
  }

  if (message.includes("OPENAI_API_KEY")) {
    return {
      title: "Live AI review is not configured on this server",
      detail:
        "The server is missing OPENAI_API_KEY. Add the key, restart the server, or use the sample packet."
    };
  }

  if (message.includes("Failed to fetch")) {
    return {
      title: "PeerPilot could not reach the review server",
      detail:
        "The local review endpoint is unavailable. Start the Node server and try again."
    };
  }

  return {
    title: "Uploaded manuscript review did not complete",
    detail: message
  };
}

function setReviewFormDisabled(isDisabled) {
  if (!form) return;
  const lockNote = document.getElementById("review-lock-note");
  const reviewFormButtons = Array.from(form.querySelectorAll("button"));
  const reviewFormFields = Array.from(form.querySelectorAll("textarea, input, select"));

  form.classList.toggle("is-disabled", isDisabled);
  reviewFormButtons.forEach((button) => {
    button.disabled = isDisabled;
  });
  reviewFormFields.forEach((field) => {
    field.disabled = isDisabled;
  });

  if (lockNote) {
    lockNote.innerHTML = isDisabled
      ? `
        <div class="tip-card review-lock-card">
          <strong>Passcode required</strong>
          <p>Unlock the instructor-uploaded manuscript before the review form becomes available.</p>
        </div>
      `
      : "";
  }
}

function renderPipeline() {
  const container = document.getElementById("pipeline-grid");
  if (!container) return;
  container.innerHTML = pipelineColumns
    .map(
      (item) => `
        <article class="pipeline-column">
          <header>
            <h4>${item.title}</h4>
            <span class="pill pill-soft">${item.count}</span>
          </header>
          <p>${item.body}</p>
        </article>
      `
    )
    .join("");
}

function renderMetrics(targetId, rows) {
  const container = document.getElementById(targetId);
  if (!container) return;
  container.innerHTML = rows
    .map(
      (item) => `
        <article class="metric-card">
          <div class="progress-row">
            <strong>${item.label}</strong>
            <span>${item.score}%</span>
          </div>
          <div class="bar"><i style="width: ${item.score}%"></i></div>
        </article>
      `
    )
    .join("");
}

function renderManuscript() {
  const topic = getCurrentTopic();
  const comparisonTopic = topicLibrary.find((item) => item.id !== topic.id) ?? topic;
  const reviewerContext = getCurrentReviewerContext();
  const sourcePill = document.getElementById("reviewer-source-pill");
  const sourceCopy = document.getElementById("reviewer-source-copy");

  document.getElementById("manuscript-title").textContent = reviewerContext.title;
  document.getElementById("review-page-title").textContent = reviewerContext.title;
  document.getElementById("landing-topic-title").textContent = topic.title;
  document.getElementById("dashboard-topic-title").textContent = topic.title;
  document.getElementById("completed-topic-title").textContent = comparisonTopic.title;
  document.getElementById("dashboard-topic-field").textContent = topic.field;
  document.getElementById("dashboard-topic-summary").textContent =
    `Next step: review this ${topic.field.toLowerCase()} manuscript and decide whether the evidence is strong enough for revision or acceptance.`;
  document.getElementById("manuscript-abstract").textContent = reviewerContext.abstract;
  pdfFrame.src = reviewerContext.pdfUrl;
  document.getElementById("manuscript-body").innerHTML = reviewerContext.previewHtml;
  document.getElementById("generated-manuscript-title").textContent = `${topic.title} APA PDF`;
  document.getElementById("generated-manuscript-summary").textContent = ensureTopicAssets(topic).summary;

  if (sourcePill && sourceCopy) {
    sourcePill.classList.remove("is-live", "is-error");
    if (reviewerContext.type === "admin") {
      sourcePill.textContent = reviewerContext.isLocked ? "Locked manuscript" : "Instructor manuscript";
      sourceCopy.textContent = reviewerContext.isLocked
        ? "Enter the passcode to unlock this instructor-uploaded manuscript for review."
        : `Unlocked reviewer packet: ${reviewerContext.fileName}.`;
      sourcePill.classList.add(reviewerContext.isLocked ? "is-error" : "is-live");
    } else {
      sourcePill.textContent = "Topic manuscript";
      sourceCopy.textContent = "Review the active topic manuscript, or unlock an instructor-uploaded PDF with its passcode.";
    }
  }

  setReviewFormDisabled(reviewerContext.isLocked);
}

function renderForm() {
  document.getElementById("summary").value = state.review.summary;
  document.getElementById("major-comments").value = state.review.major;
  document.getElementById("minor-comments").value = state.review.minor;
  document.getElementById("editor-comments").value = state.review.editor;

  methodologyButtons.forEach((button) => {
    button.classList.toggle("is-selected", Number(button.dataset.score) === state.review.methodology);
  });

  recommendationButtons.forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.value === state.review.recommendation);
  });
}

function renderFeedback() {
  const reviewerContext = getCurrentReviewerContext();
  document.getElementById("overall-score").textContent = state.score;
  document.getElementById("score-band").textContent = state.scoreBand;
  document.getElementById("editor-counsel-title").textContent =
    state.score >= 85
      ? "Keep the precision, not just the confidence"
      : state.score >= 72
        ? "Strengthen the evidence trail in your critique"
        : "Start with clarity before intensity";
  document.getElementById("feedback-summary").textContent = state.review.summary;
  document.getElementById("feedback-major").textContent = state.review.major;
  document.getElementById("benchmark-summary").textContent = reviewerContext.benchmark.summary;
  document.getElementById("benchmark-major").textContent = reviewerContext.benchmark.major;
  document.getElementById("dashboard-average-score").textContent = state.score;
  document.getElementById("editor-counsel-copy").textContent = state.counsel;

  document.getElementById("strength-list").innerHTML = state.strengths.map((item) => `<li>${item}</li>`).join("");
  document.getElementById("missed-list").innerHTML = state.missed.map((item) => `<li>${item}</li>`).join("");

  renderMetrics("metric-list", competencySeed);
  renderMetrics("feedback-metrics", state.feedbackMetrics);
  renderMetrics("weakness-list", weaknessRows);
}

function renderAuthorMode() {
  resolveAuthorReviewDelivery();
  renderAuthorWorkflow();
  const topic = getCurrentTopic();
  const request = state.authorReviewRequest;
  const uploaded = state.uploadedPdfReview;
  const isPending = Boolean(request && Date.now() < Number(request.availableAt || 0));
  const revisionCycle = request?.revisionCycle;
  const isRevisionPending = Boolean(revisionCycle && Date.now() < Number(revisionCycle.availableAt || 0));
  const isRevisionComplete = Boolean(revisionCycle && !isRevisionPending);
  const authorTitle = uploaded?.manuscriptTitle || request?.manuscriptTitle || topic.title;
  const reviewerOne = isPending
    ? `The manuscript is currently moving through the editorial workflow. Reviewer letters will release after the under-review stage concludes in ${formatRelativeEta(request.availableAt)}.`
    : isRevisionPending
      ? "The revised manuscript is back with the editor. The original reviewer letters remain the basis of evaluation while the final decision is prepared."
      : isRevisionComplete
        ? revisionCycle.followUpLetter
    : uploaded?.reviewerLetters?.[0] || uploaded?.majorComments?.[0] || topic.benchmark.major;
  const reviewerTwo = isPending
    ? "The second reviewer letter is still in preparation. The full packet will open after editorial synthesis and decision writing are complete."
    : isRevisionPending
      ? "Second-round evaluation is in progress. You will receive the final editor decision after the revised package is assessed."
      : isRevisionComplete
        ? "Second-round review complete. Compare the final decision with your response to see what carried persuasive weight."
    : uploaded?.reviewerLetters?.[1] || uploaded?.majorComments?.[1] || state.review.major;
  const editorNote = isPending
    ? "Editorial status: decision pending. The editor letter and revision counsel memo will be issued after the review window closes."
    : isRevisionPending
      ? "Editorial status: revised submission under evaluation. The final decision letter is being drafted."
      : isRevisionComplete
        ? revisionCycle.finalLetter
    : uploaded?.editorLetter ||
      (uploaded
        ? `Recommendation: ${uploaded.recommendation}. Methodology rating: ${uploaded.methodologyRating}/5. APA issues: ${uploaded.apaReferenceIssues.join(" ") || "No major issues flagged."}`
        : state.review.editor || `The editor requests a revision focused on methodological clarity and claim calibration for ${topic.title}.`);
  const authorResponseNote = document.getElementById("author-response-note");

  document.getElementById("author-page-title").textContent = authorTitle;
  document.getElementById("author-dashboard-topic-title").textContent = authorTitle;
  const reviewerProfiles = getReviewFrame(uploaded, topic).reviewerProfiles;
  document.getElementById("author-reviewer-one-label").textContent = reviewerProfiles[0]?.role || "Reviewer 1";
  document.getElementById("author-reviewer-two-label").textContent = reviewerProfiles[1]?.role || "Reviewer 2";
  document.getElementById("author-editor-note-label").textContent = uploaded
    ? "Editor"
    : "Editor";
  document.getElementById("author-reviewer-one").textContent = reviewerOne;
  document.getElementById("author-reviewer-two").textContent = reviewerTwo;
  document.getElementById("author-editor-note").textContent = editorNote;
  renderAuthorReviewFrame(uploaded, topic);
  document.getElementById("author-response-one").value = state.authorDraft.responseOne;
  document.getElementById("author-response-two").value = state.authorDraft.responseTwo;
  document.getElementById("author-cover-letter").value = state.authorDraft.coverLetter;

  if (authorResponseNote) {
    authorResponseNote.innerHTML = isPending
      ? `
        <div class="tip-card review-lock-card">
          <strong>Review packet pending</strong>
          <p>The response workspace opens after the waiting window ends and the full reviewer letters are released.</p>
        </div>
      `
      : isRevisionPending
        ? `
          <div class="tip-card review-lock-card">
            <strong>Revision under evaluation</strong>
            <p>Your rebuttal has been submitted. The second-round decision will open after the editorial review window ends.</p>
          </div>
        `
        : isRevisionComplete
          ? `
            <div class="tip-card review-lock-card author-counsel-card">
              <strong>Final counsel</strong>
              <p>${revisionCycle.counselMemo}</p>
              ${renderResolutionMatrix(revisionCycle.resolutionMatrix)}
            </div>
          `
        : uploaded?.counselMemo
        ? `
          <div class="tip-card review-lock-card author-counsel-card">
            <strong>Editorial counsel</strong>
            <p>${uploaded.counselMemo}</p>
          </div>
        `
        : "";
  }

  Array.from(authorForm.querySelectorAll("textarea, button")).forEach((element) => {
    if (element.id === "author-to-review") return;
    element.disabled = isPending || isRevisionPending || isRevisionComplete;
  });

  renderUploadStatus();
}

function renderTopicLibrary() {
  const container = document.getElementById("topic-library");
  if (!container) return;
  container.innerHTML = topicLibrary
    .map(
      (topic) => `
        <button class="simulation-card topic-library-card" data-topic-id="${topic.id}">
          <span class="pill pill-blue">${topic.field}</span>
          <h4>${topic.title}</h4>
          <p>${topic.brief}</p>
          <small>Context: ${topic.context}</small>
        </button>
      `
    )
    .join("");

  container.querySelectorAll("[data-topic-id]").forEach((button) => {
    button.addEventListener("click", () => {
      state.currentTopicId = button.dataset.topicId;
      state.reviewerSelection = {
        type: "topic",
        id: button.dataset.topicId
      };
      renderAllTopicBoundViews();
      showToast("Topic selected. Review workspace and feedback updated.");
    });
  });
}

function renderReviewerAccessLibrary() {
  const reviewerContainer = document.getElementById("reviewer-access-list");
  const adminContainer = document.getElementById("admin-reviewer-library");
  const items = state.adminManuscripts;

  const emptyMarkup = `
    <article class="simulation-card access-empty-card">
      <span class="pill pill-soft">No gated uploads</span>
      <h4>Instructor packets will appear here</h4>
      <p>Upload a PDF in Instructor Portal to make it available inside Reviewer Mode.</p>
    </article>
  `;

  if (reviewerContainer) {
    reviewerContainer.innerHTML = items.length
      ? items
          .map((item) => {
            const isSelected = state.reviewerSelection.type === "admin" && state.reviewerSelection.id === item.id;
            const isUnlocked = isAdminManuscriptUnlocked(item.id);
            return `
              <button class="simulation-card access-card ${isSelected ? "is-selected" : ""}" data-reviewer-manuscript-id="${item.id}">
                <span class="pill ${isUnlocked ? "pill-green" : "pill-amber"}">${isUnlocked ? "Unlocked" : "Passcode required"}</span>
                <h4>${item.title}</h4>
                <p>${item.field} reviewer packet</p>
                <small>${item.note || "Instructor-uploaded manuscript PDF"}</small>
              </button>
            `;
          })
          .join("")
      : emptyMarkup;

    reviewerContainer.querySelectorAll("[data-reviewer-manuscript-id]").forEach((button) => {
      button.addEventListener("click", () => {
        const selectedPacket = items.find((item) => item.id === button.dataset.reviewerManuscriptId);
        state.reviewerSelection = {
          type: "admin",
          id: button.dataset.reviewerManuscriptId
        };
        renderManuscript();
        renderFeedback();
        renderReviewerAccessLibrary();
        showToast(
          selectedPacket && isAdminManuscriptUnlocked(selectedPacket.id)
            ? "Reviewer packet loaded."
            : "Reviewer packet selected. Enter the passcode to unlock it."
        );
      });
    });
  }

  if (adminContainer) {
    adminContainer.innerHTML = items.length
      ? items
          .map(
            (item) => `
              <article class="simulation-card access-card admin-library-card">
                <span class="pill pill-amber">Passcode</span>
                <h4>${item.title}</h4>
                <p>${item.field} reviewer packet</p>
                <small>Code: ${item.passcode}</small>
                <div class="form-actions">
                  <button type="button" class="secondary-btn reviewer-btn" data-open-reviewer-id="${item.id}">Open in Reviewer Mode</button>
                  <button type="button" class="text-btn danger-text-btn" data-remove-reviewer-id="${item.id}">Remove</button>
                </div>
              </article>
            `
          )
          .join("")
      : emptyMarkup;

    adminContainer.querySelectorAll("[data-open-reviewer-id]").forEach((button) => {
      button.addEventListener("click", () => {
        state.reviewerSelection = {
          type: "admin",
          id: button.dataset.openReviewerId
        };
        activateView("review");
        renderManuscript();
        renderFeedback();
        renderReviewerAccessLibrary();
        showToast("Reviewer packet selected. Enter the passcode to unlock it.");
      });
    });

    adminContainer.querySelectorAll("[data-remove-reviewer-id]").forEach((button) => {
      button.addEventListener("click", () => {
        const previousManuscripts = [...state.adminManuscripts];
        const previousUnlockedIds = [...state.unlockedAdminIds];
        state.adminManuscripts = state.adminManuscripts.filter(
          (item) => item.id !== button.dataset.removeReviewerId
        );
        state.unlockedAdminIds = state.unlockedAdminIds.filter(
          (id) => id !== button.dataset.removeReviewerId
        );
        if (
          state.reviewerSelection.type === "admin" &&
          state.reviewerSelection.id === button.dataset.removeReviewerId
        ) {
          state.reviewerSelection = {
            type: "topic",
            id: state.currentTopicId
          };
        }
        if (!persistAdminManuscripts()) {
          state.adminManuscripts = previousManuscripts;
          state.unlockedAdminIds = previousUnlockedIds;
          renderAllTopicBoundViews();
          showToast("Could not update reviewer packet storage. Try again after removing a larger upload.");
          return;
        }
        renderAllTopicBoundViews();
        showToast("Reviewer packet removed.");
      });
    });
  }
}

function renderAllTopicBoundViews() {
  renderManuscript();
  renderFeedback();
  renderAuthorMode();
  renderTopicLibrary();
  renderReviewerAccessLibrary();
  renderSwarmTracks();
}

function renderSwarmTracks() {
  const topic = getCurrentTopic();
  const bundle = ensureTopicAssets(topic);
  document.getElementById("swarm-track-list").innerHTML = bundle.swarmTracks
    .map(
      (track) => `
        <article class="swarm-track-card">
          <strong>${track.name}</strong>
          <span>${track.focus}</span>
        </article>
      `
    )
    .join("");
}

function renderUploadedReview() {
  const container = document.getElementById("uploaded-review-result");
  const request = state.authorReviewRequest;
  const revisionCycle = request?.revisionCycle;

  if (revisionCycle && Date.now() < Number(revisionCycle.availableAt || 0)) {
    container.innerHTML = `
      <article class="swarm-track-card result-empty">
        <strong>${request.manuscriptTitle}</strong>
        <span><strong>Status:</strong> Revision under evaluation</span>
        <span><strong>Final decision:</strong> ${new Date(revisionCycle.availableAt).toLocaleString()}</span>
        <span><strong>Cycle:</strong> rebuttal review, editor synthesis, final decision</span>
      </article>
    `;
    return;
  }

  if (request && Date.now() < Number(request.availableAt || 0)) {
    container.innerHTML = `
      <article class="swarm-track-card result-empty">
        <strong>${request.manuscriptTitle}</strong>
        <span><strong>Status:</strong> Under review</span>
        <span><strong>Release:</strong> ${new Date(request.availableAt).toLocaleString()}</span>
        <span><strong>Pipeline:</strong> swarm synthesis, reviewer letters, editor counsel</span>
      </article>
    `;
    return;
  }

  if (!state.uploadedPdfReview) {
    container.innerHTML = `
      <article class="swarm-track-card result-empty">
        <strong>No review yet</strong>
        <span>Sample packet is active.</span>
      </article>
    `;
    return;
  }

  const review = state.uploadedPdfReview;
  container.innerHTML = `
    <article class="swarm-track-card">
      <strong>${review.manuscriptTitle}</strong>
      <span><strong>Recommendation:</strong> ${revisionCycle?.decision || review.recommendation}</span>
      <span><strong>Reviewer lens:</strong> ${(review.reviewPersona?.label || "Senior PhD Reviewer")} - ${(review.reviewPersona?.specialty || "educational research quality review")}</span>
      <span><strong>Methodology rating:</strong> ${review.methodologyRating}/5</span>
      <span><strong>Major issues:</strong> ${review.majorComments.slice(0, 2).join(" ")}</span>
      <span><strong>Decision basis:</strong> ${(revisionCycle?.decisionRationale || review.decisionRationale || []).slice(0, 2).join(" ")}</span>
      <span><strong>APA:</strong> ${review.apaReferenceIssues.join(" ") || "No major issues flagged."}</span>
      <span><strong>Counsel:</strong> ${revisionCycle?.counselMemo || review.counselMemo || review.confidenceNote}</span>
    </article>
  `;
}

function statusMarkup(status) {
  if (status === "Published") return `<span class="status-pill status-complete">${status}</span>`;
  if (status === "Under Review") return `<span class="status-pill status-active">${status}</span>`;
  return `<span class="status-pill status-risk">${status}</span>`;
}

function renderCohortTable() {
  const tbody = document.getElementById("cohort-table");
  tbody.innerHTML = cohortRows
    .map(
      (row) => `
        <tr>
          <td><strong>${row.name}</strong></td>
          <td>${row.field}</td>
          <td>${row.completion}</td>
          <td>${row.quality}</td>
          <td>${statusMarkup(row.status)}</td>
        </tr>
      `
    )
    .join("");
}

function computeFeedback(review) {
  let score = 58;
  const combined = `${review.summary} ${review.major} ${review.minor} ${review.editor}`.toLowerCase();
  const strengths = [];
  const missed = [];
  const metrics = competencySeed.map((item) => ({ ...item }));

  if (review.summary.trim().length > 100) {
    score += 8;
    strengths.push("Your summary captures both the paper's goal and its central limitation.");
  } else {
    missed.push("Your summary is too short to orient an editor quickly.");
  }

  if (combined.includes("figure") || combined.includes("section") || combined.includes("line")) {
    score += 10;
    strengths.push("You cite a concrete manuscript location, which makes your review actionable.");
    metrics[1].score = 82;
  } else {
    missed.push("Add figure, line, or section references so authors can locate the issue.");
    metrics[1].score = 61;
  }

  if (combined.includes("stat") || combined.includes("sample") || combined.includes("control")) {
    score += 10;
    strengths.push("You identify methodological stakes rather than only surface-level issues.");
    metrics[0].score = Math.min(95, 62 + review.methodology * 6);
  } else {
    missed.push("The review needs stronger attention to controls, sample size, or statistical support.");
    metrics[0].score = 67;
  }

  if (review.major.length > 180) {
    score += 7;
    strengths.push("Your major comments provide enough detail to support the recommendation.");
  } else {
    missed.push("Your major comments could justify the recommendation more fully.");
  }

  if (review.recommendation === "major revision") score += 5;
  if (review.methodology >= 4) score += 4;

  score = Math.max(55, Math.min(96, score));
  metrics[2].score = review.recommendation === "reject" ? 70 : 86;
  metrics[3].score = review.summary.length > 90 ? 92 : 76;
  metrics[4].score = combined.includes("clarify") || combined.includes("constructive") ? 87 : 79;

  state.score = score;
  state.scoreBand = score >= 85 ? "High proficiency" : score >= 72 ? "Developing well" : "Needs targeted practice";
  state.strengths = strengths.slice(0, 3);
  state.missed = missed.slice(0, 3);
  state.counsel =
    score >= 85
      ? "This is an effective review. Keep sharpening your evidence links so your editorial recommendation feels fully grounded in the manuscript."
      : "Your review shows good instincts, but the next gain will come from precision. Point to methods, figures, or data claims directly so your critique becomes editor-ready.";

  state.feedbackMetrics = metrics;
  renderMetrics("metric-list", metrics);
  renderMetrics("feedback-metrics", metrics);
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

function buildTopicFromForm() {
  const title = document.getElementById("topic-title-input").value.trim();
  const field = document.getElementById("topic-field-input").value;
  const context = document.getElementById("topic-context-input").value.trim();
  const brief = document.getElementById("topic-brief-input").value.trim();

  if (!title || !context || !brief) {
    showToast("Please complete the title, context, and swarm refinement prompt.");
    return null;
  }

  const fieldLens =
    field === "Instructional Technology"
      ? "design of a learning platform, tool, or AI-supported environment"
      : "mechanisms of learning, participation, and classroom interaction";

  return {
    id: `topic-${slugify(title)}`,
    title,
    field,
    context,
    brief,
    abstract:
      `This admin-created manuscript investigates ${title.toLowerCase()} in ${context}, framing the problem through ${fieldLens}. The study is intentionally configured for peer review practice within ${field}.`,
    paragraphs: [
      `The authors position ${title.toLowerCase()} as a timely problem in ${field} and report a field-based intervention situated in ${context}.`,
      `The manuscript argues that the intervention improved decision quality and learner support, but it only partially explains participant assignment, implementation fidelity, and instructor mediation.`,
      `The results section claims meaningful gains, yet the paper does not fully justify its analytic choices, measurement validity, or the relationship between observed behaviors and learning outcomes.`,
      `The discussion makes ambitious implications for ${field}, though a careful reviewer should test whether the evidence truly supports those conclusions and whether alternative explanations remain plausible.`
    ],
    benchmark: {
      summary:
        `The topic is well chosen for ${field}, but the manuscript still needs stronger reporting on implementation, measurement, and the link between intervention claims and learning evidence.`,
      major:
        `A benchmark review should interrogate the study design, the validity of the measures used in ${context}, and whether the conclusions about ${title.toLowerCase()} extend beyond what the data can support.`
    }
  };
}

async function generateTopicViaApi(payload) {
  const response = await fetch("/api/swarm/topic", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Swarm generation failed.");
  }
  return data.manuscript;
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      const base64 = result.includes(",") ? result.split(",")[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error("Failed to read the selected PDF."));
    reader.readAsDataURL(file);
  });
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Failed to load the selected PDF."));
    reader.readAsDataURL(file);
  });
}

async function reviewPdfViaApi(file) {
  const base64Data = await readFileAsBase64(file);
  const response = await fetch("/api/review-pdf", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      filename: file.name,
      base64Data
    })
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Uploaded PDF review failed.");
  }
  return data.review;
}

function downloadCurrentTopicPdf() {
  const reviewerContext = getCurrentReviewerContext();
  if (!reviewerContext.pdfUrl) {
    showToast("Unlock the reviewer packet before downloading the PDF.");
    return;
  }
  const link = document.createElement("a");
  link.href = reviewerContext.pdfUrl;
  link.download = reviewerContext.fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activateView(button.dataset.viewTarget);
  });
});

methodologyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.review.methodology = Number(button.dataset.score);
    renderForm();
  });
});

recommendationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.review.recommendation = button.dataset.value;
    renderForm();
  });
});

const saveDraftButton = document.getElementById("save-draft");
if (saveDraftButton) {
  saveDraftButton.addEventListener("click", () => {
    state.review.summary = document.getElementById("summary").value.trim();
    state.review.major = document.getElementById("major-comments").value.trim();
    state.review.minor = document.getElementById("minor-comments").value.trim();
    state.review.editor = document.getElementById("editor-comments").value.trim();
    showToast("Draft saved. Your reviewer notes are ready to continue later.");
  });
}

const saveAuthorDraftButton = document.getElementById("save-author-draft");
if (saveAuthorDraftButton) {
  saveAuthorDraftButton.addEventListener("click", () => {
    state.authorDraft.responseOne = document.getElementById("author-response-one").value.trim();
    state.authorDraft.responseTwo = document.getElementById("author-response-two").value.trim();
    state.authorDraft.coverLetter = document.getElementById("author-cover-letter").value.trim();
    showToast("Author response draft saved.");
  });
}

if (reviewerUseTopicButton) {
  reviewerUseTopicButton.addEventListener("click", () => {
    state.reviewerSelection = {
      type: "topic",
      id: state.currentTopicId
    };
    reviewerPasscodeInput.value = "";
    renderAllTopicBoundViews();
    showToast("Topic manuscript restored for Reviewer Mode.");
  });
}

if (reviewerPasscodeForm) {
  reviewerPasscodeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const selectedAdmin = getSelectedAdminManuscript();
    const enteredPasscode = reviewerPasscodeInput.value.trim();

    if (!selectedAdmin) {
      showToast("Select an instructor packet before entering a passcode.");
      return;
    }

    if (!enteredPasscode) {
      showToast("Enter the reviewer passcode first.");
      return;
    }

    if (enteredPasscode !== selectedAdmin.passcode) {
      showToast("That passcode does not match this reviewer packet.");
      return;
    }

    if (!isAdminManuscriptUnlocked(selectedAdmin.id)) {
      state.unlockedAdminIds.push(selectedAdmin.id);
    }

    reviewerPasscodeInput.value = "";
    renderAllTopicBoundViews();
    showToast("Reviewer packet unlocked.");
  });
}

if (adminManuscriptForm) {
  adminManuscriptForm.addEventListener("submit", (event) => {
    event.preventDefault();
    void (async () => {
      const title = document.getElementById("admin-manuscript-title").value.trim();
      const field = document.getElementById("admin-manuscript-field").value;
      const note = document.getElementById("admin-manuscript-note").value.trim();
      const passcode = document.getElementById("admin-manuscript-passcode").value.trim();
      const file = document.getElementById("admin-manuscript-file").files?.[0];

      if (!title || !passcode || !file) {
        showToast("Add a title, passcode, and PDF before uploading.");
        return;
      }

      if (file.type !== "application/pdf") {
        showToast("Only PDF reviewer packets are supported.");
        return;
      }

      if (file.size > ADMIN_MANUSCRIPT_LIMIT_BYTES) {
        showToast("Use a PDF smaller than 2.5 MB for the reviewer library.");
        return;
      }

      const submitButton = adminManuscriptForm.querySelector("button[type='submit']");
      if (submitButton) {
        submitButton.textContent = "Uploading...";
        submitButton.disabled = true;
      }

      try {
        const pdfDataUrl = await readFileAsDataUrl(file);
        const previousManuscripts = [...state.adminManuscripts];
        const nextPacket = {
          id: `admin-${slugify(title)}-${Date.now().toString(36)}`,
          title,
          field,
          note,
          passcode,
          fileName: file.name,
          pdfDataUrl,
          createdAt: new Date().toISOString()
        };

        state.adminManuscripts.unshift(nextPacket);
        if (!persistAdminManuscripts()) {
          state.adminManuscripts = previousManuscripts;
          showToast("This PDF could not be saved locally. Try a smaller file or remove an older reviewer packet.");
          return;
        }
        state.reviewerSelection = {
          type: "admin",
          id: nextPacket.id
        };
        adminManuscriptForm.reset();
        document.getElementById("admin-manuscript-field").value = "Learning Sciences";
        renderAllTopicBoundViews();
        showToast("Reviewer packet uploaded. Students will need the passcode to open it.");
      } catch (error) {
        showToast(error instanceof Error ? error.message : "Reviewer packet upload failed.");
      } finally {
        if (submitButton) {
          submitButton.textContent = "Upload Reviewer Packet";
          submitButton.disabled = false;
        }
      }
    })();
  });
}

if (feedbackToAuthorButton) {
  feedbackToAuthorButton.addEventListener("click", () => {
    activateView("author");
    showToast("Switched to Author Mode. Now practice responding to review comments.");
  });
}

if (authorToReviewButton) {
  authorToReviewButton.addEventListener("click", () => {
    activateView("review");
    showToast("Back in Reviewer Mode. Re-read your review with the author perspective in mind.");
  });
}

if (downloadPdfButton) {
  downloadPdfButton.addEventListener("click", () => {
    downloadCurrentTopicPdf();
  });
}

if (downloadAdminPdfButton) {
  downloadAdminPdfButton.addEventListener("click", () => {
    downloadCurrentTopicPdf();
  });
}

if (resetUploadedReviewButton) {
  resetUploadedReviewButton.addEventListener("click", () => {
    state.authorReviewRequest = null;
    state.uploadedPdfReview = null;
    persistAuthorReviewRequest();
    setUploadReviewStatus({
      phase: "idle",
      source: "sample",
      title: "Sample packet active",
      detail: "Sample packet restored."
    });
    renderUploadedReview();
    renderAuthorMode();
    showToast("Sample packet restored.");
  });
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (getCurrentReviewerContext().isLocked) {
      showToast("Unlock the manuscript before submitting a review.");
      return;
    }

    state.review.summary = document.getElementById("summary").value.trim();
    state.review.major = document.getElementById("major-comments").value.trim();
    state.review.minor = document.getElementById("minor-comments").value.trim();
    state.review.editor = document.getElementById("editor-comments").value.trim();

    if (!state.review.summary || !state.review.major) {
      showToast("Please complete the summary and major comments before submission.");
      return;
    }

    computeFeedback(state.review);
    renderFeedback();
    activateView("feedback");
    showToast("Review submitted. Coaching report is ready, and you can continue into Author Mode next.");
  });
}

if (authorForm) {
  authorForm.addEventListener("submit", (event) => {
    event.preventDefault();
    state.authorDraft.responseOne = document.getElementById("author-response-one").value.trim();
    state.authorDraft.responseTwo = document.getElementById("author-response-two").value.trim();
    state.authorDraft.coverLetter = document.getElementById("author-cover-letter").value.trim();

    if (!state.uploadedPdfReview) {
      showToast("Wait for the full review packet before submitting a revision response.");
      return;
    }

    if (state.authorReviewRequest?.revisionCycle) {
      showToast("This revision is already under evaluation.");
      return;
    }

    if (!state.authorDraft.responseOne || !state.authorDraft.responseTwo || !state.authorDraft.coverLetter) {
      showToast("Complete all author response sections before submitting.");
      return;
    }

    const outcome = buildRevisionOutcome(state.uploadedPdfReview, state.authorDraft);
    if (state.authorReviewRequest) {
      state.authorReviewRequest.revisionCycle = {
        submittedAt: Date.now(),
        availableAt: Date.now() + REVISION_REVIEW_WAIT_MS,
        ...outcome
      };
      persistAuthorReviewRequest();
    }

    renderAuthorMode();
    showToast("Revision submitted. Final editorial evaluation is now in progress.");
  });
}

if (topicForm) {
  topicForm.addEventListener("submit", (event) => {
    event.preventDefault();
    void (async () => {
      const localTopic = buildTopicFromForm();
      if (!localTopic) return;

      let nextTopic = localTopic;
      const submitButton = topicForm.querySelector("button[type='submit']");
      if (submitButton) submitButton.textContent = "Generating...";

      if (isStaticDemo) {
        if (submitButton) submitButton.textContent = "Generate Topic";
        showToast("Static demo mode: local topic generated.");
      } else {
        try {
          const manuscriptData = await generateTopicViaApi({
            title: localTopic.title,
            field: localTopic.field,
            context: localTopic.context,
            brief: localTopic.brief
          });
          nextTopic = normalizeApiTopic(localTopic, manuscriptData);
          showToast("Live swarm manuscript generated from OpenAI.");
        } catch (error) {
          showToast(error instanceof Error ? `${error.message} Using local fallback manuscript.` : "Using local fallback manuscript.");
        } finally {
          if (submitButton) submitButton.textContent = "Generate Topic";
        }
      }

      const existingIndex = topicLibrary.findIndex((topic) => topic.id === nextTopic.id);
      if (existingIndex >= 0) {
        if (topicLibrary[existingIndex].generatedBundle?.pdfUrl) {
          URL.revokeObjectURL(topicLibrary[existingIndex].generatedBundle.pdfUrl);
        }
        topicLibrary[existingIndex] = nextTopic;
      } else {
        topicLibrary.unshift(nextTopic);
      }

      state.currentTopicId = nextTopic.id;
      state.reviewerSelection = {
        type: "topic",
        id: nextTopic.id
      };
      state.review = {
        ...state.review,
        summary: `This manuscript addresses ${nextTopic.title.toLowerCase()} in ${nextTopic.context}, but the study design needs clearer support before the claims can be accepted.`,
        major: `The authors should clarify implementation fidelity, measurement validity, and whether the analytic model justifies the intervention claims made about ${nextTopic.title.toLowerCase()}.`,
        minor: "The manuscript would also benefit from clearer table labels, contextual detail, and tighter discussion framing.",
        editor: `Relevant ${nextTopic.field} topic with promise, but not yet ready without a stronger methods revision.`
      };

      renderForm();
      renderAllTopicBoundViews();
      activateView("review");
      showToast("Swarm-refined topic created and loaded into the review workflow.");
    })();
  });
}

if (analyzeUploadedPdfButton) {
  analyzeUploadedPdfButton.addEventListener("click", () => {
    void (async () => {
      const file = pdfUploadInput?.files?.[0];
      if (!file) {
        showToast("Choose a PDF manuscript before running AI review.");
        setUploadReviewStatus({
          phase: "error",
          source: "sample",
          title: "No manuscript selected",
          detail: "Choose a PDF file first."
        });
        renderAuthorMode();
        return;
      }

      analyzeUploadedPdfButton.textContent = "Queueing...";
      analyzeUploadedPdfButton.disabled = true;
      setUploadReviewStatus({
        phase: "loading",
        source: isStaticDemo ? "sample" : "live",
        title: `Preparing review request for ${file.name}`,
        detail: "Submitting manuscript into the review queue."
      });
      renderAuthorMode();

      try {
        const baseReview = isStaticDemo ? buildDemoUploadedReview(file.name) : await reviewPdfViaApi(file);
        const review = buildThoroughReviewPacket(baseReview, getCurrentTopic());
        const availableAt = Date.now() + AUTHOR_REVIEW_WAIT_MS;
        state.authorReviewRequest = {
          manuscriptTitle: review.manuscriptTitle,
          requestedAt: Date.now(),
          availableAt,
          source: isStaticDemo ? "sample" : "live",
          packet: review
        };
        persistAuthorReviewRequest();
        state.uploadedPdfReview = null;
        state.authorDraft.responseOne = `We appreciate Reviewer 1's comment regarding ${review.manuscriptTitle}. In the revision, we will address this concern directly and point to the updated sections in the manuscript.`;
        state.authorDraft.responseTwo = "We thank Reviewer 2 for the detailed feedback and will clarify the design logic, evidence alignment, and any claims that currently exceed the presented data.";
        state.authorDraft.coverLetter = `Dear Editor, thank you for the detailed review of ${review.manuscriptTitle}. We are preparing a revision that addresses the major comments, strengthens the methodological explanation, and corrects the APA reference issues identified in the review.`;
        setUploadReviewStatus({
          phase: "queued",
          source: isStaticDemo ? "sample" : "live",
          title: `Review queued for ${review.manuscriptTitle}`,
          detail: `Packet will release in ${formatRelativeEta(availableAt)}.`
        });
        renderUploadedReview();
        renderAuthorMode();
        activateView("author");
        showToast(isStaticDemo ? "Review queued in demo mode." : "Manuscript queued for delayed review delivery.");
      } catch (error) {
        state.authorReviewRequest = null;
        state.uploadedPdfReview = null;
        persistAuthorReviewRequest();
        const formattedError = formatUploadErrorMessage(error instanceof Error ? error.message : "");
        setUploadReviewStatus({
          phase: "error",
          source: "sample",
          title: formattedError.title,
          detail: `${formattedError.detail} Sample packet remains available.`
        });
        renderUploadedReview();
        renderAuthorMode();
        showToast(formattedError.title);
      } finally {
        analyzeUploadedPdfButton.textContent = "Request Review";
        analyzeUploadedPdfButton.disabled = false;
      }
    })();
  });
}

renderPipeline();
renderAllTopicBoundViews();
renderForm();
renderCohortTable();
renderUploadedReview();
window.addEventListener("hashchange", () => {
  activateView(window.location.hash.replace(/^#/, "") || "landing");
});
window.addEventListener("popstate", () => {
  activateView(window.location.hash.replace(/^#/, "") || "landing");
});
activateView(window.location.hash.replace(/^#/, "") || "landing");
