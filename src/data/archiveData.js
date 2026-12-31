export const ARCHIVE_PROFILE = {
  name: 'Bojan Pejić',
  githubUsername: 'bojankenobi',
  location: 'Belgrade, Serbia',
  tagline: 'From Paper Work Orders on the Factory Floor to Shipping 7 Live Software & AI Products in 2026',
  story:
    'After 10+ years managing printing, packaging, and manufacturing operations, I refused to accept "this is how we have always done it." Throughout 2026, I paired real-world operational scars with Google Gemini models and modern cloud tooling (NeonDB, React, Python, Vercel)—turning paper-era factory bottlenecks into 7 live, deployed products.',
  links: {
    portfolio: 'https://bojanpejic.com',
    github: 'https://github.com/bojankenobi',
    linkedin: 'https://www.linkedin.com/in/bojanpejic86/',
  },
  stats: [
    { label: 'Shipped Products in 2026', value: '7', sub: 'FabrikaOS, CAD, Portfolio, Games & AI' },
    { label: 'Industry Background', value: '10+ yrs', sub: 'Operations, packaging & production' },
    { label: 'Core AI Partner', value: 'Gemini', sub: 'Built across 2026 Gemini generations' },
    { label: 'Paper Processes Replaced', value: '100%', sub: 'Orders, requisitions, die-cuts & tracking' },
  ],
};

export const PROJECTS_2026 = [
  {
    id: 'fabrikaos',
    quarter: 'Q1–Q2 2026',
    title: 'FabrikaOS',
    subtitle: 'Modular Production Planning & Factory ERP',
    category: 'ERP & Factory',
    accent: '#f59e0b',
    liveUrl: 'https://fabrikaos.vercel.app/',
    repoUrl: 'https://github.com/bojankenobi/fabrikaos',
    stack: ['NeonDB (Postgres)', 'Python', 'Production Planning', 'Auto-Requisitions', 'Vercel'],
    problem:
      'Cosmetics & chemical manufacturing (shampoos, conditioners, peroxide, alcohol) was stuck in the "stone age"—paper work orders, manual material requisitions, untracked barrels, and painful inventory counts.',
    shipped:
      'A modular operating system with full product/raw/semi-finished catalogs, work-order creation that auto-generates material requisitions, barrel tracking, production statistics, and inventory counts—built to scale into purchasing and warehousing.',
    lesson:
      'Software only wins on a factory floor when operators spend less time on bureaucracy and more time on actual work. Build piece by piece with the people using it every day.',
  },
  {
    id: 'ldiecut',
    quarter: 'Q2 2026',
    title: 'L-DieCut Studio',
    subtitle: 'Engineering & CAD Die-Cut Automation Web App',
    category: 'Engineering & CAD',
    accent: '#38bdf8',
    liveUrl: 'https://ldiecut.lumaerp.app/',
    repoUrl: 'https://github.com/bojankenobi',
    stack: ['React', 'Vite', 'CAD / DXF', 'PDF / SVG Export', 'Offline-First'],
    problem:
      'Matching packaging die-cut specs against warehouse tooling took manual lookups, prone to millimeter errors that ruin entire print runs.',
    shipped:
      'A responsive web app supporting 5 die-cutting technologies, automated stock tooling matching by minimum tolerance delta, input validation, and 1-click CNC-ready DXF/PDF/SVG export.',
    lesson:
      'Domain knowledge is an unfair advantage: knowing print tolerances turned a simple React app into a real production engineering tool.',
  },
  {
    id: 'estimator',
    quarter: 'Q2–Q3 2026',
    title: 'Automated Cost & Label Estimator',
    subtitle: 'Real-Time Production Pricing & Spec Calculator',
    category: 'ERP & Factory',
    accent: '#10b981',
    liveUrl: 'https://estimatetest.streamlit.app/',
    repoUrl: 'https://github.com/bojankenobi',
    stack: ['Python', 'Streamlit', 'SQLite', 'Pricing Logic', 'UAT Tested'],
    problem:
      'Quoting custom packaging and labels manually across disconnected spreadsheets took 20–40 minutes per inquiry and risked margin-killing calculation mistakes.',
    shipped:
      'A clean Python/Streamlit estimator validated against historical orders that turns material, format, and run parameters into accurate cost quotes in under 2 minutes.',
    lesson:
      'Always validate formulas against messy real-world historical data before trusting an app in daily commercial work.',
  },
  {
    id: 'overclock',
    quarter: 'Q3 2026',
    title: 'OVERCLOCK',
    subtitle: 'Full-Stack Reddit Devvit Arcade Game',
    category: 'Games & Playable',
    accent: '#a855f7',
    liveUrl: 'https://www.reddit.com/r/OverclockArcade/',
    repoUrl: 'https://github.com/bojankenobi',
    stack: ['TypeScript', 'React', 'Express REST API', 'Redis', 'Telemetry'],
    problem:
      'Wanted to push beyond internal business apps and ship a live, public, client-server interactive game with real persistence, leaderboards, and retention mechanics.',
    shipped:
      'A live Reddit Devvit web game powered by strict TypeScript, Express REST endpoints, Redis global leaderboards, daily retention streaks, and user-journey telemetry.',
    lesson:
      'Shipping a public game forces ruthless clarity on latency, state edge cases, and what actually makes a user come back tomorrow.',
  },
  {
    id: 'casinopwa',
    quarter: 'Q3–Q4 2026',
    title: 'Multi-Game Casino Terminal PWA',
    subtitle: 'Playable Slot Engine & RNG Mechanics Lab',
    category: 'Games & Playable',
    accent: '#ec4899',
    liveUrl: 'https://mbdemoslot.vercel.app/',
    repoUrl: 'https://github.com/bojankenobi',
    stack: ['HTML5', 'JavaScript', 'RNG Modeling', '3-Tier Jackpots', 'PWA'],
    problem:
      'After managing real regulated gaming operations (Grand Slot), I wanted to deconstruct slot loops, kinetic UI feedback, and jackpot math from the inside out.',
    shipped:
      'A playable browser/PWA terminal featuring 5 game modes, 3-tier progressive mystery jackpots, RNG payout modeling, and balance edge-case validation.',
    lesson:
      'Building a playable prototype teaches you more about math, pacing, and visual psychology than reading 50 design docs.',
  },
  {
    id: 'jobradar',
    quarter: 'Q4 2026',
    title: 'JobRadar AI',
    subtitle: 'Autonomous Python + Gemini Job Intelligence & Dashboard',
    category: 'AI & Automation',
    accent: '#06b6d4',
    liveUrl: 'https://bojanpejic.com',
    repoUrl: 'https://github.com/bojankenobi',
    stack: ['Python 3', 'Gemini 2.5 Flash API', 'IMAP Triage', 'REST APIs', 'Task Scheduler'],
    problem:
      'Manually reading dozens of job postings across portals every day caused burnout and wasted hours on mismatched roles.',
    shipped:
      'A zero-cost scheduled Python automation pipeline that pulls Remote EU APIs and Gmail alerts every morning at 09:00, scores fit with deterministic disqualifiers, tailors CVs via Gemini JSON guardrails, and renders a sleek interactive browser dashboard.',
    lesson:
      'The best AI workflows combine deterministic rules (fast, predictable, $0) with LLMs only where judgment and personalization truly matter.',
  },
  {
    id: 'bojanpejic',
    quarter: 'Q4 2026',
    title: 'bojanpejic.com',
    subtitle: 'Official Personal Portfolio & Builder Hub',
    category: 'AI & Automation',
    accent: '#818cf8',
    liveUrl: 'https://bojanpejic.com',
    repoUrl: 'https://github.com/bojankenobi/bojanpejic',
    stack: ['Web', 'Portfolio Architecture', 'Live Demos', 'Vercel', 'Updated Dec 31, 2026'],
    problem:
      'After shipping half a dozen real tools across different domains (ERP, CAD, games, AI), my work needed one clean, official home to share with engineers, founders, and hiring teams.',
    shipped:
      'Launched and continuously refined my official personal website bojanpejic.com—bringing together my story, live demos, GitHub repositories, and 2026 milestones in one fast hub (freshly updated on Dec 31, 2026).',
    lesson:
      'Shipping in public matters just as much as writing the code—having a live home for your work turns side projects into real opportunities.',
  },
];

export const MILESTONES_2026 = [
  { date: 'Jan–Mar 2026', title: 'Left the "Stone Age" Behind', text: 'Started mapping paper factory workflows and built the first modules of FabrikaOS.' },
  { date: 'Apr–Jun 2026', title: 'Shipped CAD & Cost Tools', text: 'Deployed L-DieCut Studio and the Streamlit cost estimator into real daily use.' },
  { date: 'Jul–Sep 2026', title: 'Went Public with Games & APIs', text: 'Built OVERCLOCK on Reddit Devvit (Express + Redis) and the Multi-Game Slot PWA.' },
  { date: 'Oct–Dec 2026', title: 'Automated My Own Career Hunt', text: 'Built JobRadar with Gemini 2.5 Flash, passed a major Digital Product Owner Case Study, and sealed this 2026 Archive.' },
];

export const TIME_CAPSULE_LETTER = {
  dateWritten: 'December 31, 2026',
  openDate: 'December 31, 2027',
  greeting: 'Dear Future Bojan (December 31, 2027),',
  paragraphs: [
    'If you are reading this a year from now, remember where 2026 started: paper work orders, manual spreadsheets, and the quiet decision to stop complaining about broken processes and start building the tools yourself.',
    'In 2026 you proved that 10+ years of operational experience is not a detour from tech—it is your superpower. You shipped FabrikaOS, L-DieCut Studio, OVERCLOCK, a Slot Engine PWA, and JobRadar. You learned how to pair human judgment with AI agents without losing rigor or honesty.',
    'For 2027, keep three promises: (1) Land a role where you build real systems and mentor people every day, (2) Keep shipping small, useful public tools in the open, and (3) Never lose the humility of being a beginner whenever a new technology arrives.',
  ],
  signoff: 'Keep building. — Bojan, Belgrade, Dec 31, 2026',
};

export const FALLBACK_AI_ANSWERS = {
  recruiter:
    'In 2026, Bojan Pejić proved a rare hybrid profile: 10+ years of real-world manufacturing and operations leadership paired with rapid, autonomous software execution. Instead of only writing specs, he replaced paper-era factory workflows by shipping FabrikaOS (production planning & automated requisitions), L-DieCut Studio (engineering CAD/DXF tool), a Python/Streamlit cost estimator, OVERCLOCK (Express/Redis live game), and JobRadar (a scheduled Python + Gemini 2.5 Flash automation suite). He bridges business reality and technical delivery cleanly.',
  builder:
    'Bojan\'s 2026 is a masterclass in scratch-your-own-itch building. Starting from paper factory work orders, he shipped 6 real products in a single year—spanning Python/SQL factory ERPs (FabrikaOS), React CAD automation (L-DieCut Studio), a Reddit Devvit game with Redis leaderboards (OVERCLOCK), and a zero-cost Gemini-powered job radar. His secret wasn\'t chasing hype; it was turning domain knowledge into working tools in days instead of months.',
  future:
    'Look back at 2026 with pride, Bojan. This was the year you turned a decade of operational grit into six live software products—from FabrikaOS rescuing a paper-bound factory to JobRadar automating your own career search with Gemini. Whatever 2027 brought, remember this exact momentum: when you combine curiosity, discipline, and honest execution, nothing stays in the "stone age" for long.',
  roadmap2027:
    '1. **Scale FabrikaOS into a Multi-Plant Open Template:** Expand FabrikaOS with full purchasing, raw-material warehousing, and an AI anomaly assistant for production bottlenecks.\n2. **Bridge Operations & AI in a Full-Time Leadership Role:** Step into a Product, Process Automation, or AI Solutions role where your hybrid operations + Python/Gemini background drives measurable daily ROI.\n3. **Ship & Share in Public:** Publish monthly technical breakdowns on DEV.to and GitHub—turning every real-world operational headache into an open-source micro-tool.',
};
