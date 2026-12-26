// Tiny DOM-based effects engine: sparkles, heart trails, emoji rain, confetti.
// These are fire-and-forget, so they live outside React state for smoothness.

const reduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function layer() {
  return document.getElementById('fx') || document.body;
}

function spawn(className, text, style, life = 2000) {
  const el = document.createElement('span');
  el.className = className;
  el.textContent = text;
  Object.assign(el.style, style);
  layer().appendChild(el);
  setTimeout(() => el.remove(), life);
  return el;
}

const SPARK_COLORS = ['#ff6b9a', '#ffb3c8', '#ffd166', '#9ad0ff', '#e63950', '#c9a7ff'];

export function sparkleBurst(x, y, n = 10) {
  const count = reduced() ? Math.min(n, 4) : n;
  for (let i = 0; i < count; i++) {
    const a = (Math.PI * 2 * i) / count + rand(-0.3, 0.3);
    const d = rand(30, 90);
    spawn('fx-spark', pick(['✦', '✧', '♥', '✨', '❤']), {
      left: x + 'px',
      top: y + 'px',
      color: pick(SPARK_COLORS),
      fontSize: rand(10, 20) + 'px',
      '--dx': Math.cos(a) * d + 'px',
      '--dy': Math.sin(a) * d + 'px',
    }, 900);
  }
}

let lastTrail = 0;
export function heartTrail(x, y) {
  const now = performance.now();
  if (now - lastTrail < 55 || reduced()) return;
  lastTrail = now;
  spawn('fx-trail', pick(['♥', '♡', '❤', '✿']), {
    left: x + 'px',
    top: y + 'px',
    color: pick(SPARK_COLORS),
    fontSize: rand(10, 16) + 'px',
  }, 1000);
}

export function emojiRain(emojis, count = 28, { up = false } = {}) {
  const n = reduced() ? Math.min(8, count) : count;
  for (let i = 0; i < n; i++) {
    const dur = rand(2.4, 4.2);
    const delay = rand(0, 1.2);
    spawn(up ? 'fx-rise' : 'fx-rain', pick(emojis), {
      left: rand(0, 96) + 'vw',
      fontSize: rand(18, 38) + 'px',
      animationDuration: dur + 's',
      animationDelay: delay + 's',
      '--rot': rand(-220, 220) + 'deg',
      '--sway': rand(-60, 60) + 'px',
    }, (dur + delay) * 1000 + 100);
  }
}

export function floatFrom(x, y, emojis, n = 8) {
  for (let i = 0; i < n; i++) {
    const dur = rand(1.2, 2.2);
    spawn('fx-float', pick(emojis), {
      left: x + rand(-30, 30) + 'px',
      top: y + 'px',
      fontSize: rand(16, 30) + 'px',
      animationDuration: dur + 's',
      animationDelay: rand(0, 0.4) + 's',
      '--sway': rand(-80, 80) + 'px',
    }, dur * 1000 + 500);
  }
}

export function centerOf(el) {
  if (!el) return { x: innerWidth / 2, y: innerHeight / 2 };
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

// Canvas confetti fired from both bottom corners, with little hearts mixed in.
export function confetti({ count = 170 } = {}) {
  const n = reduced() ? 40 : count;
  const c = document.createElement('canvas');
  c.className = 'fx-canvas';
  document.body.appendChild(c);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = window.innerWidth;
  const H = window.innerHeight;
  c.width = W * dpr;
  c.height = H * dpr;
  const ctx = c.getContext('2d');
  ctx.scale(dpr, dpr);
  const colors = ['#ff6b9a', '#ffc2d4', '#ffd166', '#9ad0ff', '#e63950', '#b8f2e6', '#c9a7ff', '#fff'];
  const parts = Array.from({ length: n }, (_, i) => {
    const left = i % 2 === 0;
    const angle = left ? rand(-75, -45) : rand(-135, -105);
    const speed = rand(9, 17) * Math.min(1, H / 700 + 0.25);
    return {
      x: left ? -10 : W + 10,
      y: H * rand(0.65, 0.95),
      vx: Math.cos((angle * Math.PI) / 180) * speed,
      vy: Math.sin((angle * Math.PI) / 180) * speed,
      r: rand(4, 9),
      rot: rand(0, Math.PI * 2),
      vr: rand(-0.25, 0.25),
      color: pick(colors),
      shape: pick(['rect', 'rect', 'circle', 'heart']),
      wobble: rand(0, 10),
    };
  });
  const start = performance.now();
  function heart(x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.3);
    ctx.bezierCurveTo(x, y, x - s, y, x - s, y + s * 0.35);
    ctx.bezierCurveTo(x - s, y + s * 0.8, x, y + s, x, y + s * 1.2);
    ctx.bezierCurveTo(x, y + s, x + s, y + s * 0.8, x + s, y + s * 0.35);
    ctx.bezierCurveTo(x + s, y, x, y, x, y + s * 0.3);
    ctx.fill();
  }
  function frame(t) {
    ctx.clearRect(0, 0, W, H);
    let alive = 0;
    for (const p of parts) {
      p.vy += 0.22;
      p.vx *= 0.99;
      p.vy *= 0.99;
      p.wobble += 0.12;
      p.x += p.vx + Math.sin(p.wobble) * 0.6;
      p.y += p.vy;
      p.rot += p.vr;
      if (p.y < H + 20) alive++;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.shape === 'rect') ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2 + Math.abs(Math.sin(p.wobble)) * p.r / 2);
      else if (p.shape === 'circle') { ctx.beginPath(); ctx.arc(0, 0, p.r / 2, 0, Math.PI * 2); ctx.fill(); }
      else heart(0, -p.r / 2, p.r / 1.6);
      ctx.restore();
    }
    if (alive && t - start < 7000) requestAnimationFrame(frame);
    else c.remove();
  }
  requestAnimationFrame(frame);
}

export function toast(text) {
  window.dispatchEvent(new CustomEvent('lovetoast', { detail: text }));
}
