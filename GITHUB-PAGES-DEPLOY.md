# GitHub Pages Deploy

This project now includes a static GitHub Pages build in:

- `docs/index.html`
- `docs/styles.css`
- `docs/app.js`

## What works in GitHub Pages

- Landing page
- Learner dashboard
- Reviewer Mode
- Feedback screen
- Author Mode in static demo mode
- Local topic generation demo
- Simulated manuscript upload review demo

## What is demo-only in GitHub Pages

- Swarm topic generation uses local fallback content
- PDF upload review uses a local simulated review packet
- No server routes or OpenAI API calls run in Pages

## How to publish

1. Push this repository to GitHub.
2. In the repository settings, open `Pages`.
3. Set the source to `Deploy from a branch`.
4. Choose your main branch and the `/docs` folder.
5. Save.

GitHub Pages will publish the static demo from the `docs/` folder.

For full API-backed deployment later, use Vercel with the root app and `server.mjs`.
