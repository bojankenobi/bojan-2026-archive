# Bojan Pejić — 2026 Builder Archive (`DEV New Year Challenge`)

An interactive **2026 Archive & Digital Time Capsule** celebrating the journey from paper-based factory operations to shipping 6 live software, CAD, game, and AI products in 2026.

Built for the **[DEV New Year Challenge: Build Your 2026 Archive](https://dev.to/challenges/new-year-2026-12-30)** — competing in the **Best Use of Google AI** prize category using **Gemini 2.5 Flash**.

## Features
- **Interactive 2026 Project Vault:** Filterable showcase of all 6 shipped 2026 products (**FabrikaOS**, **L-DieCut Studio**, **Cost Estimator**, **OVERCLOCK**, **Multi-Game Casino PWA**, and **JobRadar AI**) with live demos, problems solved, and lessons learned.
- **Live GitHub 2026 Telemetry:** Fetches real-time public repository stats and language distribution from `api.github.com/users/bojankenobi`.
- **Google AI (`gemini-2.5-flash`) Archive Intelligence:**
  - *Ask My 2026 Archive* — Q&A grounded strictly in Bojan's 2026 archive data.
  - *AI Year-in-Review Lenses* — Dynamic summaries tailored for Recruiters, Fellow Builders, or Future Bojan (2027).
  - *2027 Mission Generator* — Generates a concrete 3-step 2027 roadmap from 2026 lessons.
  - Includes a secure Vercel Serverless proxy (`api/gemini.js`) + graceful fallback mode when running locally without an API key.
- **Unsealable 2026 → 2027 Time Capsule Letter.**

## Local Development
```bash
npm install
npm run dev
```

## Deploy to Vercel (with Google AI)
1. Push this repo to GitHub.
2. Import into [Vercel](https://vercel.com/new).
3. Add Environment Variable: `GEMINI_API_KEY` (free key from [Google AI Studio](https://aistudio.google.com/apikey)).
4. Deploy!
