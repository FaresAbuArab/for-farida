import { useMemo, useState } from 'react';
import { centerOf, floatFrom, sparkleBurst, toast } from '../fx.js';

const LIGHT_COLORS = ['#ffd166', '#ff6b9a', '#9ad0ff', '#b8f2e6', '#ff4d6d', '#fff1a8'];
const ORN_COLORS = ['#e63950', '#ffb3c8', '#9ad0ff', '#ffd166', '#c9a7ff', '#ff6b9a'];

// A point on a quadratic curve, for placing lights along the garlands.
const qp = (p0, p1, p2, t) => ({
  x: (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
  y: (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1],
});

const GARLANDS = [
  [[118, 122], [160, 146], [202, 114]],
  [[92, 206], [164, 240], [240, 194]],
  [[60, 300], [160, 342], [266, 290]],
  [[136, 76], [160, 88], [182, 72]],
];

const TIERS = [
  { cx: 160, top: 170, b: 350, hw: 142 },
  { cx: 160, top: 96, b: 252, hw: 108 },
  { cx: 160, top: 34, b: 156, hw: 74 },
];

const tierPath = ({ cx, top, b, hw }) =>
  `M${cx} ${top} L${cx + hw} ${b} Q${cx + hw * 0.66} ${b + 16} ${cx + hw * 0.33} ${b} Q${cx} ${b + 16} ${cx - hw * 0.33} ${b} Q${cx - hw * 0.66} ${b + 16} ${cx - hw} ${b} Z`;

const ORNAMENTS = [
  [140, 128], [184, 136], [110, 214], [150, 226], [206, 222], [232, 240],
  [80, 316], [124, 326], [196, 330], [244, 318], [168, 286], [100, 262], [212, 280], [160, 182],
];

export default function ChristmasTree() {
  const [wishes, setWishes] = useState(0);

  const lights = useMemo(() => {
    const out = [];
    GARLANDS.forEach((g, gi) => {
      const n = gi === 3 ? 4 : 7 + gi * 2;
      for (let i = 0; i <= n; i++) {
        const p = qp(g[0], g[1], g[2], i / n);
        out.push({ ...p, c: LIGHT_COLORS[(i + gi) % LIGHT_COLORS.length], d: 2.6 + (gi * 9 + i) * 0.05, blink: (i % 3) * 0.4 });
      }
    });
    return out;
  }, []);

  const flakes = useMemo(
    () => Array.from({ length: 46 }, () => ({
      left: Math.random() * 100, size: 6 + Math.random() * 14, dur: 6 + Math.random() * 8,
      delay: -Math.random() * 12, drift: (Math.random() - 0.5) * 80, ch: Math.random() > 0.5 ? '❄' : '•',
    })),
    []
  );

  const wish = (e) => {
    const { x, y } = centerOf(e.currentTarget);
    sparkleBurst(x, y, 20);
    floatFrom(x, y, ['⭐', '✨', '💫', '🌟'], 10);
    const msgs = [
      'Make a wish ⭐ … mine already came true (it’s you).',
      'Wish granted: one more date after this one 😌',
      'Okay, unlimited wishes for you. Rules are made by me 💗',
    ];
    toast(msgs[Math.min(wishes, msgs.length - 1)]);
    setWishes((w) => w + 1);
  };

  return (
    <div className="tree-stage">
      <div className="tree-moon" />
      <div className="tree-stars">
        {Array.from({ length: 18 }, (_, i) => (
          <span key={i} style={{ left: (i * 53) % 100 + '%', top: (i * 29) % 45 + '%', animationDelay: (i % 6) * 0.4 + 's' }}>✦</span>
        ))}
      </div>
      <p className="tree-title">Merry Christmas, my love 🎄</p>

      <div className="snow">
        {flakes.map((f, i) => (
          <span key={i} style={{ left: f.left + '%', fontSize: f.size, animationDuration: f.dur + 's', animationDelay: f.delay + 's', '--drift': f.drift + 'px' }}>{f.ch}</span>
        ))}
      </div>

      <div className="ground" />

      <div className="tree-wrap">
        <div className="tree-glow" />
        <svg className="tree" viewBox="0 0 320 420" role="img" aria-label="A Christmas tree growing out of the snow, covered in lights and ornaments">
          <defs>
            <radialGradient id="tg-ball" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#fff" stopOpacity=".9" />
              <stop offset="35%" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="tg-tree" x1="0" x2="1">
              <stop offset="0" stopColor="#3fa66b" />
              <stop offset=".55" stopColor="#2f8f5b" />
              <stop offset="1" stopColor="#226e45" />
            </linearGradient>
            <filter id="tg-glow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          <rect x="142" y="340" width="36" height="58" rx="5" fill="#8a5a3c" stroke="#5e3a24" strokeWidth="2" />
          {TIERS.map((t, i) => (
            <g key={i}>
              <path d={tierPath(t)} fill="url(#tg-tree)" stroke="#1b5a38" strokeWidth="2.5" strokeLinejoin="round" />
              <path d={`M${t.cx} ${t.top + 10} L${t.cx - t.hw * 0.7} ${t.b - 6}`} stroke="#5cc28a" strokeWidth="3" opacity=".45" strokeLinecap="round" />
              <path d={`M${t.cx - t.hw + 8} ${t.b - 2} Q${t.cx - t.hw * 0.66} ${t.b + 10} ${t.cx - t.hw * 0.33} ${t.b - 2}`} stroke="#fff" strokeWidth="5" fill="none" opacity=".85" strokeLinecap="round" />
            </g>
          ))}

          {GARLANDS.map((g, i) => (
            <path key={i} className="garland" d={`M${g[0][0]} ${g[0][1]} Q${g[1][0]} ${g[1][1]} ${g[2][0]} ${g[2][1]}`} stroke="#ffd6e2" strokeWidth="2" fill="none" style={{ animationDelay: 2.4 + i * 0.2 + 's' }} />
          ))}

          {ORNAMENTS.map(([x, y], i) => (
            <g key={i} className="ornament" style={{ animationDelay: 2.9 + i * 0.09 + 's', transformOrigin: `${x}px ${y}px` }}>
              <rect x={x - 3} y={y - 11} width="6" height="4" rx="1" fill="#d4af37" />
              <circle cx={x} cy={y} r={i % 3 === 0 ? 9 : 7.5} fill={ORN_COLORS[i % ORN_COLORS.length]} stroke="rgba(0,0,0,.15)" />
              <circle cx={x} cy={y} r={i % 3 === 0 ? 9 : 7.5} fill="url(#tg-ball)" />
            </g>
          ))}

          {lights.map((l, i) => (
            <circle key={i} className="light" cx={l.x} cy={l.y} r="4" fill={l.c} filter="url(#tg-glow)" style={{ animationDelay: `${l.d}s, ${l.d + 0.5 + l.blink}s` }} />
          ))}

          <g className="presents">
            <rect x="72" y="372" width="48" height="34" rx="4" fill="#ff8fb1" stroke="#c94f78" strokeWidth="2" />
            <rect x="92" y="372" width="8" height="34" fill="#fff1a8" />
            <path d="M96 372 C 86 360, 80 366, 96 372 C 112 366, 106 360, 96 372" stroke="#ffd166" strokeWidth="3" fill="none" />
            <rect x="200" y="380" width="44" height="26" rx="4" fill="#9ad0ff" stroke="#5b9bd5" strokeWidth="2" />
            <rect x="218" y="380" width="8" height="26" fill="#fff" />
            <rect x="244" y="388" width="30" height="18" rx="3" fill="#ffd166" stroke="#d6a21e" strokeWidth="2" />
            <text x="96" y="396" textAnchor="middle" fontSize="11" fontFamily="Caveat, cursive" fill="#7a1f3d">F 💗</text>
          </g>
        </svg>

        <button className="tree-star" onClick={wish} aria-label="The star. Tap to make a wish">
          <span className="star-rays" />
          <svg viewBox="0 0 50 50" width="54" height="54" aria-hidden="true">
            <polygon points="25,2 31,18 48,18 34,29 39,46 25,36 11,46 16,29 2,18 19,18" fill="#ffd84d" stroke="#e0a800" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="25,9 28,19 20,19" fill="#fff6c2" opacity=".8" />
          </svg>
        </button>
      </div>
    </div>
  );
}
