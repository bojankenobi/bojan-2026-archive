---
title: "From the Factory Floor to 6 Live Apps: My 2026 Builder Archive (Powered by Gemini 2.5 Flash)"
published: false
tags: devchallenge, newyearchallenge, gemini, webdev
---

*This is a submission for the [DEV New Year Challenge: Build Your 2026 Archive](https://dev.to/challenges/new-year-2026-12-30)*

## What I Built
My **2026 Builder Archive** is an interactive digital time capsule documenting the year I stopped accepting *"this is how we have always done it"* on the factory floor and shipped **6 real, deployed software & AI products**.

After 10+ years managing printing, packaging, and manufacturing operations in Belgrade, 2026 was the year I combined domain scars with modern web tooling and **Google AI (Gemini)** to solve real problems I faced every day:

- **FabrikaOS** (`fabrikaos.vercel.app`) — A modular production planning & ERP system replacing paper work orders, manual material requisitions, barrel tracking, and inventory counts in cosmetics/chemical manufacturing.
- **L-DieCut Studio** (`ldiecut.lumaerp.app`) — An engineering CAD web app matching packaging die-cuts against warehouse tooling across 5 technologies with 1-click DXF/PDF/SVG export.
- **Automated Cost & Label Estimator** (`estimatetest.streamlit.app`) — Cutting custom print/packaging quote times from 30+ minutes to under 2 minutes.
- **OVERCLOCK** (`reddit.com/r/OverclockArcade`) — A live full-stack Reddit Devvit arcade game with TypeScript, Express REST APIs, Redis leaderboards, and daily retention streaks.
- **Multi-Game Casino Terminal PWA** (`mbdemoslot.vercel.app`) — A playable slot engine prototype exploring RNG math, 3-tier mystery jackpots, and kinetic UI feedback.
- **JobRadar AI** — A scheduled Python + Gemini 2.5 Flash + Gmail IMAP pipeline with a self-contained browser dashboard that automated my own career search.

Visitors can filter all 6 projects, explore my live GitHub language footprint, unseal my **2026 → 2027 Letter to Future Me**, and interact directly with my archive through **Google Gemini 2.5 Flash**.

## Demo
- **Live Deployed Archive:** `https://YOUR-VERCEL-URL.vercel.app` *(replace after Vercel deploy)*
- **Screenshots:** *(drag & drop 2 screenshots of the live site here)*

## Code
- **Public GitHub Repository:** `https://github.com/bojankenobi/bojan-2026-archive` *(replace if you choose a different repo name)*

## How I Built It
- **Frontend:** React 18 + Vite with a custom industrial-blueprint-to-AI-cyan visual theme (amber representing the factory floor transitioning into electric cyan for AI & software).
- **Live GitHub Telemetry:** Fetches real-time public repository stats and language distribution from `api.github.com/users/bojankenobi`.
- **Google AI Integration (`Best Use of Google AI`):**
  - Implemented a lightweight **Vercel Serverless Function** (`/api/gemini.js`) calling **`gemini-2.5-flash`** so the `GEMINI_API_KEY` stays completely server-side.
  - Strictly grounds Gemini responses in my structured 2026 archive JSON (preventing hallucinations) across **3 interactive modes**:
    1. **Ask My 2026 Archive** — Custom Q&A about any project, stack decision, or lesson learned.
    2. **Perspective Lens** — Dynamically synthesizes my 2026 archive for a *Hiring Manager/CTO*, a *Fellow Indie Builder*, or *Future Bojan (Dec 2027)*.
    3. **2027 Mission Generator** — Synthesizes my 2026 lessons into a concrete 3-step 2027 roadmap.
  - Includes a clean graceful preview fallback when run locally without an API key.

## Prize Categories
- **Best Use of Google AI** — Uses **Gemini 2.5 Flash** via a secure serverless proxy (`api/gemini.js`) to turn a static year-in-review into a grounded, conversational archive, multi-perspective reflector, and 2027 roadmap synthesizer.

Thanks for reading—and happy building in 2027!
