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
- **Visual-First Interactive Frontend:** React 18 + Vite designed around an industrial-amber-to-AI-cyan visual narrative:
  - **Interactive Particle Canvas:** 60fps mouse-reactive constellation shifting from warm factory amber on the left to electric AI cyan on the right.
  - **52-Week 2026 Shipping Heatmap:** Interactive quarterly momentum bar highlighting what shipped each quarter.
  - **Draggable Before/After 2026 Transformation Slider:** Tactile split-screen slider comparing *Jan 2026 ("The Stone Age": paper work orders & manual sheets)* vs. *Dec 2026 ("AI Builder Era")*.
  - **Custom Animated SVG Project Previews:** Visual-first cards (live production flow for FabrikaOS, CAD blueprint for L-DieCut, radar sweep for JobRadar, arcade leaderboard for OVERCLOCK) with expandable story deep-dives.
- **Live GitHub Telemetry:** Fetches real-time public repository stats and language distribution from `api.github.com/users/bojankenobi`.
- **Hardened Google AI Integration (`Best Use of Google AI`):**
  - Lightweight **Vercel Serverless Function** (`/api/gemini.js`) calling **`gemini-2.5-flash`** so `GEMINI_API_KEY` stays server-side.
  - **4 Production Security Guardrails:** immutable server-side archive context (ignores client-injected context), strict topic-lock & anti-prompt-injection instructions, per-IP sliding-window rate limiting (10 req / 10 min) + input/token caps, and Origin validation.
  - **3 Interactive Modes:** *Ask My 2026 Archive*, *Perspective Lens* (Hiring Manager / Indie Builder / Future Bojan 2027), and *2027 Roadmap Generator*, with graceful preview fallback when run locally without an API key.

## Prize Categories
- **Best Use of Google AI** — Uses **Gemini 2.5 Flash** via a secure serverless proxy (`api/gemini.js`) to turn a static year-in-review into a grounded, conversational archive, multi-perspective reflector, and 2027 roadmap synthesizer.

Thanks for reading—and happy building in 2027!
