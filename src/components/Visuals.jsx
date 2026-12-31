import React, { useEffect, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

/**
 * Lightweight 60fps interactive particle field:
 * Warm amber sparks (factory floor) on left transitioning to electric cyan nodes (AI era) on right.
 */
export function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let mouse = { x: -999, y: -999 };

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const W = () => canvas.offsetWidth;
    const H = () => canvas.offsetHeight;

    const particles = Array.from({ length: 48 }, () => ({
      x: Math.random() * W(),
      y: Math.random() * H(),
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: 1.5 + Math.random() * 2,
    }));

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onLeave = () => {
      mouse = { x: -999, y: -999 };
    };
    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('mouseleave', onLeave);

    const draw = () => {
      const w = W();
      const h = H();
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        const ratio = Math.max(0, Math.min(1, p.x / Math.max(1, w)));
        const rCol = Math.round(245 * (1 - ratio) + 56 * ratio);
        const gCol = Math.round(158 * (1 - ratio) + 189 * ratio);
        const bCol = Math.round(11 * (1 - ratio) + 248 * ratio);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rCol},${gCol},${bCol},0.75)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 115) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${rCol},${gCol},${bCol},${0.18 * (1 - dist / 115)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (md < 140) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(56,189,248,${0.38 * (1 - md / 140)})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}

/**
 * Custom animated SVG visual artwork for each of Bojan's 6 shipped 2026 projects.
 */
export function ProjectVisual({ id, accent }) {
  switch (id) {
    case 'fabrikaos':
      return (
        <svg viewBox="0 0 360 118" className="proj-svg">
          <defs>
            <linearGradient id="fabGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <rect width="360" height="118" rx="10" fill="url(#fabGrad)" />
          {/* Production Flow Nodes */}
          <line x1="58" y1="58" x2="302" y2="58" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 5" className="svg-dash" />
          {[
            { x: 58, lbl: 'ORDER', sub: '#WO-2026' },
            { x: 140, lbl: 'AUTO-REQ', sub: 'BOM Sync' },
            { x: 222, lbl: 'BARRELS', sub: 'Batch ID' },
            { x: 302, lbl: 'NEONDB', sub: 'Postgres' },
          ].map((n) => (
            <g key={n.lbl}>
              <rect x={n.x - 32} y="36" width="64" height="44" rx="8" fill="#0b1222" stroke="#f59e0b" strokeWidth="1.4" />
              <text x={n.x} y="55" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono">{n.lbl}</text>
              <text x={n.x} y="70" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="Inter">{n.sub}</text>
            </g>
          ))}
          <circle cx="58" cy="58" r="4" fill="#fbbf24" className="svg-pulse" />
          <text x="16" y="20" fill="#fbbf24" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono">FABRIKA_OS // LIVE PRODUCTION FLOW</text>
        </svg>
      );

    case 'ldiecut':
      return (
        <svg viewBox="0 0 360 118" className="proj-svg">
          <rect width="360" height="118" rx="10" fill="#081426" />
          {/* CAD Blueprint Grid */}
          <path d="M0 24H360 M0 48H360 M0 72H360 M0 96H360 M45 0V118 M90 0V118 M135 0V118 M180 0V118 M225 0V118 M270 0V118 M315 0V118" stroke="rgba(56,189,248,0.12)" strokeWidth="1" />
          {/* Die-cut blueprint shape */}
          <rect x="64" y="30" width="128" height="62" rx="10" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" strokeWidth="2" />
          <rect x="74" y="38" width="108" height="46" rx="6" fill="none" stroke="#7dd3fc" strokeWidth="1" strokeDasharray="4 3" />
          <line x1="64" y1="104" x2="192" y2="104" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="128" y="114" textAnchor="middle" fill="#fde68a" fontSize="8.5" fontFamily="JetBrains Mono">120.0 mm (±0.1mm)</text>
          {/* Export pills */}
          <rect x="218" y="30" width="118" height="22" rx="5" fill="#0f2540" stroke="#38bdf8" strokeWidth="1" />
          <text x="277" y="44" textAnchor="middle" fill="#e0f2fe" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono">MATCH: TOOL #D-418</text>
          <rect x="218" y="60" width="36" height="22" rx="5" fill="rgba(56,189,248,0.2)" />
          <text x="236" y="74" textAnchor="middle" fill="#38bdf8" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">DXF</text>
          <rect x="259" y="60" width="36" height="22" rx="5" fill="rgba(56,189,248,0.2)" />
          <text x="277" y="74" textAnchor="middle" fill="#38bdf8" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">PDF</text>
          <rect x="300" y="60" width="36" height="22" rx="5" fill="rgba(56,189,248,0.2)" />
          <text x="318" y="74" textAnchor="middle" fill="#38bdf8" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">SVG</text>
          <text x="16" y="19" fill="#38bdf8" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono">L-DIECUT // CAD ENGINE</text>
        </svg>
      );

    case 'estimator':
      return (
        <svg viewBox="0 0 360 118" className="proj-svg">
          <rect width="360" height="118" rx="10" fill="#071b18" />
          <text x="16" y="20" fill="#34d399" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono">COST_ESTIMATOR // 35 MIN → 90 SEC</text>
          {[
            { x: 34, h: 32, lbl: 'MAT' },
            { x: 84, h: 52, lbl: 'DIE' },
            { x: 134, h: 68, lbl: 'RUN' },
            { x: 184, h: 46, lbl: 'FIN' },
          ].map((b) => (
            <g key={b.lbl}>
              <rect x={b.x} y={96 - b.h} width="32" height={b.h} rx="4" fill="#10b981" fillOpacity="0.35" stroke="#34d399" strokeWidth="1.2" />
              <text x={b.x + 16} y="110" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="JetBrains Mono">{b.lbl}</text>
            </g>
          ))}
          <rect x="236" y="34" width="106" height="62" rx="8" fill="#0b2923" stroke="#10b981" strokeWidth="1.3" />
          <text x="289" y="54" textAnchor="middle" fill="#a7f3d0" fontSize="8.5" fontFamily="JetBrains Mono">UNIT QUOTE</text>
          <text x="289" y="75" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono">€0.042</text>
          <text x="289" y="89" textAnchor="middle" fill="#34d399" fontSize="8" fontFamily="Inter">Verified SQLite</text>
        </svg>
      );

    case 'overclock':
      return (
        <svg viewBox="0 0 360 118" className="proj-svg">
          <rect width="360" height="118" rx="10" fill="#140c24" />
          <text x="16" y="20" fill="#c084fc" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono">OVERCLOCK // REDDIT DEVVIT ARCADE</text>
          {/* Neon Arcade Grid */}
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4].map((col) => {
              const hot = (row === 1 && col === 2) || (row === 2 && col === 3) || (row === 0 && col === 1);
              return (
                <rect
                  key={`${row}-${col}`}
                  x={26 + col * 32}
                  y={30 + row * 19}
                  width="26"
                  height="14"
                  rx="3"
                  fill={hot ? '#a855f7' : 'rgba(168,85,247,0.16)'}
                  stroke={hot ? '#f0abfc' : 'rgba(168,85,247,0.35)'}
                  strokeWidth="1"
                />
              );
            })
          )}
          <rect x="206" y="30" width="134" height="72" rx="8" fill="#1e1136" stroke="#a855f7" strokeWidth="1.2" />
          <text x="218" y="48" fill="#e9d5ff" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">REDIS LEADERBOARD</text>
          <text x="218" y="65" fill="#fde68a" fontSize="9" fontFamily="JetBrains Mono">01. PLAYER_A  9,420</text>
          <text x="218" y="80" fill="#cbd5e1" fontSize="9" fontFamily="JetBrains Mono">02. BOJAN_K   8,890</text>
          <text x="218" y="95" fill="#94a3b8" fontSize="8.5" fontFamily="JetBrains Mono">STREAK: 14 DAYS 🔥</text>
        </svg>
      );

    case 'casinopwa':
      return (
        <svg viewBox="0 0 360 118" className="proj-svg">
          <rect width="360" height="118" rx="10" fill="#1f0b1a" />
          <text x="16" y="20" fill="#f472b6" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono">SLOT ENGINE PWA // 3-TIER JACKPOT</text>
          {[
            { x: 24, sym: '7', col: '#fbbf24' },
            { x: 84, sym: '7', col: '#fbbf24' },
            { x: 144, sym: '7', col: '#fbbf24' },
          ].map((r, idx) => (
            <g key={idx}>
              <rect x={r.x} y="32" width="50" height="68" rx="8" fill="#0f0714" stroke="#ec4899" strokeWidth="1.5" />
              <text x={r.x + 25} y="78" textAnchor="middle" fill={r.col} fontSize="30" fontWeight="800" fontFamily="JetBrains Mono">{r.sym}</text>
            </g>
          ))}
          <rect x="212" y="32" width="128" height="20" rx="5" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" strokeWidth="1" />
          <text x="276" y="45" textAnchor="middle" fill="#fde68a" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">GRAND: 124,500</text>
          <rect x="212" y="57" width="128" height="19" rx="5" fill="rgba(236,72,153,0.16)" stroke="#ec4899" strokeWidth="1" />
          <text x="276" y="70" textAnchor="middle" fill="#fbcfe8" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">MAJOR: 28,400</text>
          <rect x="212" y="81" width="128" height="19" rx="5" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth="1" />
          <text x="276" y="94" textAnchor="middle" fill="#bae6fd" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">RNG VERIFIED ✓</text>
        </svg>
      );

    case 'bojanpejic':
      return (
        <svg viewBox="0 0 360 118" className="proj-svg">
          <rect width="360" height="118" rx="10" fill="#0d1126" />
          <text x="16" y="20" fill="#a5b4fc" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono">BOJANPEJIC.COM // OFFICIAL HUB</text>
          <rect x="20" y="30" width="320" height="74" rx="8" fill="#131a36" stroke="#818cf8" strokeWidth="1.2" />
          <circle cx="34" cy="42" r="3" fill="#ef4444" />
          <circle cx="44" cy="42" r="3" fill="#f59e0b" />
          <circle cx="54" cy="42" r="3" fill="#22c55e" />
          <text x="72" y="45" fill="#94a3b8" fontSize="8.5" fontFamily="JetBrains Mono">https://bojanpejic.com</text>
          <line x1="20" y1="53" x2="340" y2="53" stroke="rgba(129,140,248,0.25)" strokeWidth="1" />
          <text x="34" y="72" fill="#ffffff" fontSize="12" fontWeight="800" fontFamily="Inter">Bojan Pejić — Builder &amp; Ops</text>
          <text x="34" y="88" fill="#c7d2fe" fontSize="8.5" fontFamily="JetBrains Mono">7 LIVE PROJECTS • UPDATED DEC 31, 2026</text>
          <rect x="260" y="65" width="66" height="24" rx="5" fill="rgba(129,140,248,0.22)" stroke="#818cf8" strokeWidth="1" />
          <text x="293" y="80" textAnchor="middle" fill="#e0e7ff" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">LIVE ↗</text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 360 118" className="proj-svg">
          <rect width="360" height="118" rx="10" fill="#071824" />
          <text x="16" y="20" fill="#22d3ee" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono">JOBRADAR AI // 09:00 DAILY SCAN</text>
          {/* Radar Circles */}
          <circle cx="82" cy="68" r="36" fill="none" stroke="rgba(34,211,238,0.22)" strokeWidth="1.2" />
          <circle cx="82" cy="68" r="24" fill="none" stroke="rgba(34,211,238,0.3)" strokeWidth="1.2" />
          <circle cx="82" cy="68" r="12" fill="none" stroke="rgba(34,211,238,0.45)" strokeWidth="1.2" />
          <line x1="82" y1="68" x2="112" y2="48" stroke="#22d3ee" strokeWidth="2" />
          <circle cx="96" cy="54" r="3.5" fill="#4ade80" className="svg-pulse" />
          <circle cx="68" cy="78" r="3" fill="#fbbf24" />
          {/* Match cards */}
          <rect x="140" y="32" width="200" height="22" rx="5" fill="#0d2536" stroke="#22c55e" strokeWidth="1" />
          <text x="150" y="46" fill="#86efac" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">95% MATCH • AI Customer Success</text>
          <rect x="140" y="59" width="200" height="22" rx="5" fill="#0d2536" stroke="#38bdf8" strokeWidth="1" />
          <text x="150" y="73" fill="#bae6fd" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">92% MATCH • Process Automation</text>
          <rect x="140" y="86" width="200" height="20" rx="5" fill="#0d2536" stroke="rgba(148,163,184,0.3)" strokeWidth="1" />
          <text x="150" y="99" fill="#94a3b8" fontSize="8" fontFamily="JetBrains Mono">GEMINI 2.5 FLASH + IMAP + DASHBOARD</text>
        </svg>
      );
  }
}

/**
 * Interactive draggable Before -> After 2026 Transformation Slider.
 */
export function TransformationSlider() {
  const [split, setSplit] = useState(54);

  return (
    <div className="slider-wrap">
      <div className="slider-stage">
        {/* AFTER (Right / Full background) */}
        <div className="slider-pane slider-after">
          <div className="slider-badge mono" style={{ color: '#38bdf8', borderColor: 'rgba(56,189,248,0.4)' }}>
            DEC 2026 • AI BUILDER ERA
          </div>
          <h3>Automated, Live &amp; Data-Driven</h3>
          <ul>
            <li>⚡ <strong>FabrikaOS:</strong> 1-click work orders + automatic requisitions &amp; live inventory</li>
            <li>📐 <strong>L-DieCut Studio:</strong> Automated tolerance match + instant DXF/PDF/SVG</li>
            <li>🤖 <strong>JobRadar AI:</strong> 09:00 scheduled Gemini 2.5 Flash pipeline &amp; browser dashboard</li>
            <li>🎮 <strong>OVERCLOCK &amp; Slot PWA:</strong> Live client-server games &amp; telemetry</li>
          </ul>
        </div>

        {/* BEFORE (Left / Clipped overlay) */}
        <div className="slider-pane slider-before" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
          <div className="slider-badge mono" style={{ color: '#fbbf24', borderColor: 'rgba(245,158,11,0.45)' }}>
            JAN 2026 • THE "STONE AGE"
          </div>
          <h3>Paper Orders &amp; Manual Spreadsheets</h3>
          <ul>
            <li>📄 Paper work orders &amp; hand-written material requisitions on the factory floor</li>
            <li>🔍 Manual warehouse tooling searches prone to costly millimeter mistakes</li>
            <li>⏳ 30–40 minutes per custom cost estimate in fragile, disconnected Excel sheets</li>
            <li>😩 Hours wasted every day manually scrolling job boards &amp; copying text</li>
          </ul>
        </div>

        {/* Divider Handle */}
        <div className="slider-divider" style={{ left: `${split}%` }}>
          <div className="slider-knob">
            <MoveHorizontal size={16} />
          </div>
        </div>

        <input
          type="range"
          min="10"
          max="90"
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Compare January 2026 vs December 2026"
          className="slider-range"
        />
      </div>
      <div className="slider-hint mono">← Drag the handle to compare Jan 2026 vs. Dec 2026 →</div>
    </div>
  );
}

/**
 * Visual 2026 Shipping Momentum Heatmap (52 weeks) with interactive quarter highlight.
 */
const HEAT_LEVELS = [
  1, 1, 2, 1, 2, 2, 3, 2, 3, 3, 2, 3, 3,
  2, 3, 4, 3, 3, 4, 4, 3, 2, 3, 4, 3, 4,
  3, 4, 4, 3, 4, 4, 3, 4, 4, 3, 4, 4, 3,
  4, 4, 4, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4,
];

const QUARTER_NOTES = [
  { q: 'Q1 2026', label: 'FabrikaOS Foundations — replacing paper factory orders' },
  { q: 'Q2 2026', label: 'L-DieCut Studio & Cost Estimator shipped into daily ops' },
  { q: 'Q3 2026', label: 'OVERCLOCK (Reddit Devvit + Redis) & Casino Slot PWA' },
  { q: 'Q4 2026', label: 'JobRadar AI (Gemini 2.5 Flash) + 2026 Builder Archive' },
];

export function ActivityHeatmap() {
  const [activeQ, setActiveQ] = useState(3);

  return (
    <div className="heatmap-card">
      <div className="heatmap-head">
        <div>
          <span className="mono" style={{ fontSize: 12, color: 'var(--cyan)', fontWeight: 700 }}>
            2026 SHIPPING MOMENTUM (52 WEEKS)
          </span>
          <div style={{ fontSize: 13.5, color: '#e2e8f0', marginTop: 3 }}>
            <strong>{QUARTER_NOTES[activeQ].q}:</strong> {QUARTER_NOTES[activeQ].label}
          </div>
        </div>
        <div className="chips">
          {QUARTER_NOTES.map((qn, idx) => (
            <button
              key={qn.q}
              className={`chip ${activeQ === idx ? 'active' : ''}`}
              onClick={() => setActiveQ(idx)}
              style={{ padding: '4px 10px', fontSize: 11.5 }}
            >
              {qn.q}
            </button>
          ))}
        </div>
      </div>

      <div className="heatmap-grid">
        {HEAT_LEVELS.map((lvl, i) => {
          const qIdx = Math.min(3, Math.floor(i / 13));
          const isHighlighted = qIdx === activeQ;
          return (
            <div
              key={i}
              className={`heat-cell lvl-${lvl} ${isHighlighted ? 'hot' : ''}`}
              onMouseEnter={() => setActiveQ(qIdx)}
              title={`Week ${i + 1} (${QUARTER_NOTES[qIdx].q})`}
            />
          );
        })}
      </div>
    </div>
  );
}
