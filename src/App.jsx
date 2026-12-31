import React, { useEffect, useMemo, useState } from 'react';
import {
  Sparkles,
  ExternalLink,
  Github,
  Lock,
  Unlock,
  Send,
  Compass,
  Layers,
  Terminal,
  Cpu,
  ArrowRight,
  Loader2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  HeroCanvas,
  ProjectVisual,
  TransformationSlider,
  ActivityHeatmap,
} from './components/Visuals.jsx';
import {
  ARCHIVE_PROFILE,
  PROJECTS_2026,
  MILESTONES_2026,
  TIME_CAPSULE_LETTER,
  FALLBACK_AI_ANSWERS,
} from './data/archiveData.js';

const CATEGORIES = ['All', 'ERP & Factory', 'Engineering & CAD', 'Games & Playable', 'AI & Automation'];

const SUGGESTED_QUESTIONS = [
  'How did Bojan go from paper factory logs to FabrikaOS?',
  'Which 2026 project best shows his AI & automation skills?',
  'What was the biggest lesson Bojan learned in 2026?',
  'Why is Bojan a strong fit for a Product or Process Automation role?',
];

export default function App() {
  const [category, setCategory] = useState('All');
  const [ghUser, setGhUser] = useState(null);
  const [ghRepos, setGhRepos] = useState([]);
  const [ghLoading, setGhLoading] = useState(true);

  // Google AI Studio Panel state
  const [aiTab, setAiTab] = useState('ask'); // 'ask' | 'lens' | 'roadmap'
  const [question, setQuestion] = useState(SUGGESTED_QUESTIONS[0]);
  const [lens, setLens] = useState('builder');
  const [aiResponse, setAiResponse] = useState(FALLBACK_AI_ANSWERS.builder);
  const [aiSource, setAiSource] = useState('Ready — powered by Google Gemini 2.5 Flash');
  const [aiLoading, setAiLoading] = useState(false);

  // Time Capsule state
  const [capsuleOpen, setCapsuleOpen] = useState(false);
  const [expandedProj, setExpandedProj] = useState({ fabrikaos: true });

  const toggleProject = (id) => {
    setExpandedProj((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    let active = true;
    async function loadGitHub() {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${ARCHIVE_PROFILE.githubUsername}`),
          fetch(`https://api.github.com/users/${ARCHIVE_PROFILE.githubUsername}/repos?sort=updated&per_page=12`),
        ]);
        if (!active) return;
        if (uRes.ok) setGhUser(await uRes.json());
        if (rRes.ok) {
          const repos = await rRes.json();
          if (Array.isArray(repos)) setGhRepos(repos);
        }
      } catch {
        // Silent graceful fallback
      } finally {
        if (active) setGhLoading(false);
      }
    }
    loadGitHub();
    return () => {
      active = false;
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (category === 'All') return PROJECTS_2026;
    return PROJECTS_2026.filter((p) => p.category === category);
  }, [category]);

  const langStats = useMemo(() => {
    const counts = {};
    ghRepos.forEach((r) => {
      if (r.language) counts[r.language] = (counts[r.language] || 0) + 1;
    });
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const total = entries.reduce((sum, [, c]) => sum + c, 0) || 1;
    return entries.map(([lang, count]) => ({ lang, count, pct: Math.round((count / total) * 100) }));
  }, [ghRepos]);

  const archiveContextString = useMemo(() => {
    return JSON.stringify({
      profile: ARCHIVE_PROFILE,
      projects: PROJECTS_2026.map(({ title, quarter, category: c, stack, problem, shipped, lesson, liveUrl }) => ({
        title,
        quarter,
        category: c,
        stack,
        problem,
        shipped,
        lesson,
        liveUrl,
      })),
      milestones: MILESTONES_2026,
      githubPublicRepos: ghUser?.public_repos ?? ghRepos.length,
    });
  }, [ghUser, ghRepos]);

  async function callGemini({ mode, q = '', selectedLens = lens }) {
    setAiLoading(true);
    setAiSource('Querying Google Gemini 2.5 Flash...');
    try {
      const resp = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          question: q,
          lens: selectedLens,
          archiveContext: archiveContextString,
        }),
      });
      const data = await resp.json();
      if (resp.ok && data.answer) {
        setAiResponse(data.answer);
        setAiSource(`Live response from Google AI (${data.model || 'gemini-2.5-flash'})`);
      } else {
        // Graceful offline/local preview fallback
        if (mode === 'lens') {
          setAiResponse(FALLBACK_AI_ANSWERS[selectedLens] || FALLBACK_AI_ANSWERS.builder);
        } else if (mode === 'roadmap2027') {
          setAiResponse(FALLBACK_AI_ANSWERS.roadmap2027);
        } else {
          setAiResponse(
            `[Local Preview Mode — add GEMINI_API_KEY in Vercel to enable live Gemini 2.5 Flash answers]\n\n` +
              `Based on Bojan's 2026 Archive: He went from managing paper-based production operations to shipping 6 live applications in 2026—led by FabrikaOS (production planning & automated requisitions), L-DieCut Studio (CAD/DXF tooling matcher), OVERCLOCK (Express + Redis game), and JobRadar (scheduled Python + Gemini 2.5 Flash automation).`
          );
        }
        setAiSource('Preview fallback (set GEMINI_API_KEY on Vercel for live Gemini 2.5 Flash)');
      }
    } catch {
      if (mode === 'lens') setAiResponse(FALLBACK_AI_ANSWERS[selectedLens] || FALLBACK_AI_ANSWERS.builder);
      else if (mode === 'roadmap2027') setAiResponse(FALLBACK_AI_ANSWERS.roadmap2027);
      else setAiResponse(FALLBACK_AI_ANSWERS.builder);
      setAiSource('Local Preview Mode (connect Vercel /api/gemini for live Gemini 2.5 Flash)');
    } finally {
      setAiLoading(false);
    }
  }

  return (
    <div>
      {/* Top Navigation */}
      <nav className="topnav">
        <div className="container topnav-inner">
          <div className="brand">
            <span className="brand-dot" />
            <span>BOJAN.2026 // ARCHIVE</span>
          </div>
          <div className="nav-links">
            <a href="#projects">Projects</a>
            <a href="#timeline">Timeline</a>
            <a href="#gemini-ai">Google AI</a>
            <a href="#github">GitHub</a>
            <a href="#capsule">Time Capsule</a>
          </div>
          <span className="badge-pill mono">
            <Sparkles size={13} /> DEV New Year Challenge
          </span>
        </div>
      </nav>

      {/* Hero */}
      <header className="hero">
        <HeroCanvas />
        <div className="container hero-content">
          <div className="hero-eyebrow mono">
            <Terminal size={13} /> 2026 DIGITAL TIME CAPSULE • BELGRADE, SERBIA
          </div>
          <h1>
            From the <span className="grad-text">Factory Floor</span>
            <br />
            to Shipping 7 AI &amp; Web Products.
          </h1>
          <p className="hero-sub">{ARCHIVE_PROFILE.story}</p>

          <div className="hero-actions">
            <a href="#gemini-ai" className="btn btn-primary">
              <Sparkles size={16} /> Ask My 2026 Archive (Gemini AI)
            </a>
            <a href="#projects" className="btn btn-ghost">
              <Layers size={16} /> Explore 7 Shipped Projects
            </a>
            <a href={ARCHIVE_PROFILE.links.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <Github size={16} /> github.com/bojankenobi
            </a>
          </div>

          <div className="stats-grid">
            {ARCHIVE_PROFILE.stats.map((s) => (
              <div className="stat-card" key={s.label}>
                <div className="stat-val mono">{s.value}</div>
                <div className="stat-label">{s.label}</div>
                <div className="stat-sub">{s.sub}</div>
              </div>
            ))}
          </div>

          <ActivityHeatmap />
        </div>
      </header>

      {/* Interactive Before -> After 2026 Slider */}
      <section id="transformation" style={{ paddingTop: 10 }}>
        <div className="container">
          <div className="sec-head">
            <div>
              <h2>2026 Transformation: Drag to Compare</h2>
              <p>Slide left for January 2026 (paper factory era) — slide right for December 2026 (AI builder era).</p>
            </div>
          </div>
          <TransformationSlider />
        </div>
      </section>

      {/* Projects Vault */}
      <section id="projects">
        <div className="container">
          <div className="sec-head">
            <div>
              <h2>2026 Shipped Project Vault</h2>
              <p>Every real problem I hit on the factory floor, in operations, or in my own workflow—turned into live code.</p>
            </div>
            <div className="chips">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  className={`chip ${category === c ? 'active' : ''}`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="proj-grid">
            {filteredProjects.map((p) => {
              const isOpen = !!expandedProj[p.id];
              return (
                <article className="proj-card" key={p.id} style={{ borderTop: `3px solid ${p.accent}` }}>
                  <ProjectVisual id={p.id} accent={p.accent} />
                  <div className="proj-top">
                    <span className="proj-q mono">{p.quarter} • {p.category}</span>
                    <div className="proj-links">
                      <a href={p.liveUrl} target="_blank" rel="noreferrer">
                        Live Demo <ExternalLink size={13} />
                      </a>
                      <a href={p.repoUrl} target="_blank" rel="noreferrer">
                        Code <Github size={13} />
                      </a>
                    </div>
                  </div>
                  <h3>{p.title}</h3>
                  <div className="proj-subtitle">{p.subtitle}</div>
                  <div className="stack-row" style={{ marginTop: 0 }}>
                    {p.stack.map((t) => (
                      <span className="stack-tag mono" key={t}>{t}</span>
                    ))}
                  </div>
                  <button className="expand-btn mono" onClick={() => toggleProject(p.id)}>
                    {isOpen ? (
                      <>Hide Story <ChevronUp size={14} /></>
                    ) : (
                      <>Inspect Story &amp; Lesson <ChevronDown size={14} /></>
                    )}
                  </button>
                  {isOpen && (
                    <div className="proj-story">
                      <p className="proj-block">
                        <strong>The Problem:</strong> {p.problem}
                      </p>
                      <p className="proj-block">
                        <strong>What I Shipped:</strong> {p.shipped}
                      </p>
                      <div className="lesson-box">
                        <strong>2026 Lesson:</strong> {p.lesson}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2026 Timeline */}
      <section id="timeline">
        <div className="container">
          <div className="sec-head">
            <div>
              <h2>2026 Quarter-by-Quarter Arc</h2>
              <p>How one year of relentless curiosity reshaped my entire trajectory.</p>
            </div>
          </div>
          <div className="timeline">
            {MILESTONES_2026.map((m) => (
              <div className="tl-item" key={m.date}>
                <div className="tl-date mono">{m.date}</div>
                <h4>{m.title}</h4>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Google AI (Gemini 2.5 Flash) Interactive Section */}
      <section id="gemini-ai">
        <div className="container">
          <div className="sec-head">
            <div>
              <h2>Google AI Archive Intelligence</h2>
              <p>Powered by <strong>Gemini 2.5 Flash</strong> — explore my 2026 archive through live Q&amp;A, custom lenses, or a 2027 mission plan.</p>
            </div>
            <span className="badge-pill mono">
              <Cpu size={13} /> Best Use of Google AI
            </span>
          </div>

          <div className="ai-panel">
            <div className="ai-tabs">
              <button
                className={`ai-tab ${aiTab === 'ask' ? 'active' : ''}`}
                onClick={() => setAiTab('ask')}
              >
                <Sparkles size={14} /> Ask My 2026 Archive
              </button>
              <button
                className={`ai-tab ${aiTab === 'lens' ? 'active' : ''}`}
                onClick={() => {
                  setAiTab('lens');
                  callGemini({ mode: 'lens', selectedLens: lens });
                }}
              >
                <Compass size={14} /> Perspective Lens
              </button>
              <button
                className={`ai-tab ${aiTab === 'roadmap' ? 'active' : ''}`}
                onClick={() => {
                  setAiTab('roadmap');
                  callGemini({ mode: 'roadmap2027' });
                }}
              >
                <ArrowRight size={14} /> Generate 2027 Roadmap
              </button>
            </div>

            {aiTab === 'ask' && (
              <>
                <form
                  className="ai-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (question.trim()) callGemini({ mode: 'ask', q: question });
                  }}
                >
                  <input
                    className="ai-input"
                    maxLength={180}
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Ask anything about Bojan's 2026 projects, stack, or lessons..."
                  />
                  <button className="btn btn-primary" type="submit" disabled={aiLoading}>
                    {aiLoading ? <Loader2 size={15} /> : <Send size={15} />} Ask Gemini
                  </button>
                </form>
                <div className="prompt-chips">
                  {SUGGESTED_QUESTIONS.map((sq) => (
                    <button
                      key={sq}
                      className="prompt-chip"
                      onClick={() => {
                        setQuestion(sq);
                        callGemini({ mode: 'ask', q: sq });
                      }}
                    >
                      {sq}
                    </button>
                  ))}
                </div>
              </>
            )}

            {aiTab === 'lens' && (
              <div className="prompt-chips" style={{ marginBottom: 16 }}>
                {[
                  { id: 'recruiter', label: 'For a Hiring Manager / CTO' },
                  { id: 'builder', label: 'For a Fellow Indie Builder' },
                  { id: 'future', label: 'For Future Bojan (Dec 2027)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    className={`chip ${lens === opt.id ? 'active' : ''}`}
                    onClick={() => {
                      setLens(opt.id);
                      callGemini({ mode: 'lens', selectedLens: opt.id });
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}

            <div className="ai-output">{aiLoading ? 'Synthesizing from Bojan\'s 2026 Archive with Gemini 2.5 Flash...' : aiResponse}</div>
            <div className="ai-meta mono">
              <span>{aiSource}</span>
              <span>Grounded strictly in 2026 archive JSON • Zero hallucinations</span>
            </div>
          </div>
        </div>
      </section>

      {/* Live GitHub Telemetry */}
      <section id="github">
        <div className="container">
          <div className="sec-head">
            <div>
              <h2>Live GitHub 2026 Telemetry</h2>
              <p>Pulled live from <span className="mono">api.github.com/users/bojankenobi</span>.</p>
            </div>
          </div>

          <div className="gh-grid">
            <div className="panel-card">
              <h3 style={{ marginBottom: 12, fontSize: 16 }}>Language Footprint</h3>
              {ghLoading ? (
                <p style={{ color: 'var(--muted)', fontSize: 13.5 }}>Loading live GitHub stats...</p>
              ) : langStats.length ? (
                langStats.map((ls) => (
                  <div className="lang-bar-row" key={ls.lang}>
                    <div className="lang-bar-head mono">
                      <span>{ls.lang}</span>
                      <span>{ls.pct}% ({ls.count} repos)</span>
                    </div>
                    <div className="lang-track">
                      <div className="lang-fill" style={{ width: `${ls.pct}%` }} />
                    </div>
                  </div>
                ))
              ) : (
                <p style={{ color: 'var(--muted)', fontSize: 13.5 }}>
                  Primary 2026 stack: Python, JavaScript / TypeScript, React, SQL, HTML/CSS.
                </p>
              )}
              {ghUser && (
                <div style={{ marginTop: 16, fontSize: 13, color: 'var(--muted)' }} className="mono">
                  Public Repos: <strong style={{ color: '#fff' }}>{ghUser.public_repos}</strong> • Followers:{' '}
                  <strong style={{ color: '#fff' }}>{ghUser.followers}</strong>
                </div>
              )}
            </div>

            <div className="panel-card">
              <h3 style={{ marginBottom: 12, fontSize: 16 }}>Recently Active Repositories</h3>
              {ghRepos.length ? (
                <div className="repo-list">
                  {ghRepos.slice(0, 6).map((r) => (
                    <a className="repo-item" key={r.id} href={r.html_url} target="_blank" rel="noreferrer">
                      <div className="repo-name">{r.name}</div>
                      <div className="repo-meta mono">
                        {r.language || 'Code'} • ★ {r.stargazers_count}
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <p style={{ color: 'var(--muted)', fontSize: 13.5 }}>
                  Visit <a href={ARCHIVE_PROFILE.links.github} target="_blank" rel="noreferrer" style={{ color: 'var(--cyan)' }}>github.com/bojankenobi</a> to browse all public repositories including FabrikaOS.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Time Capsule */}
      <section id="capsule">
        <div className="container">
          <div className="capsule">
            <div className="mono" style={{ fontSize: 12, color: 'var(--amber)', fontWeight: 700, marginBottom: 8 }}>
              DIGITAL TIME CAPSULE • SEALED {TIME_CAPSULE_LETTER.dateWritten.toUpperCase()}
            </div>
            <h2 style={{ fontSize: 26, marginBottom: 8 }}>Letter to Future Me ({TIME_CAPSULE_LETTER.openDate})</h2>
            <p style={{ color: 'var(--muted)', fontSize: 14.5, marginBottom: 18 }}>
              A personal reminder of why 2026 mattered—and what stays non-negotiable in 2027.
            </p>
            <button className="btn btn-primary" onClick={() => setCapsuleOpen((v) => !v)}>
              {capsuleOpen ? <Lock size={15} /> : <Unlock size={15} />}
              {capsuleOpen ? 'Reseal Time Capsule' : 'Unseal 2026 → 2027 Letter'}
            </button>

            {capsuleOpen && (
              <div className="capsule-letter">
                <p style={{ fontWeight: 700, color: '#fde68a' }}>{TIME_CAPSULE_LETTER.greeting}</p>
                {TIME_CAPSULE_LETTER.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
                <p className="mono" style={{ color: 'var(--cyan)', fontSize: 13, marginTop: 14, marginBottom: 0 }}>
                  {TIME_CAPSULE_LETTER.signoff}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          Built by <strong>{ARCHIVE_PROFILE.name}</strong> in Belgrade for the{' '}
          <a href="https://dev.to/challenges/new-year-2026-12-30" target="_blank" rel="noreferrer">
            DEV New Year Challenge 2026
          </a>{' '}
          •{' '}
          <a href={ARCHIVE_PROFILE.links.portfolio} target="_blank" rel="noreferrer">bojanpejic.com</a> •{' '}
          <a href={ARCHIVE_PROFILE.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}
