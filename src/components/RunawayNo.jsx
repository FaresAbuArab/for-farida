import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { floatFrom } from '../fx.js';

const MAX_TRIES = 11;
const LABELS = ['NO 🙄', 'NO 🙄', 'no?', 'nope', 'nuh uh', 'bye 👋', 'NO 🙄', 'can’t catch me', 'zoom 💨', 'help', 'ok I’m leaving'];
const rand = (a, b) => a + Math.random() * (b - a);

// The NO button. It cannot be clicked, tapped or keyboard-pressed: every attempt
// (hover, approach, pointer down, touch, Enter/Space) makes it run somewhere else.
export default function RunawayNo({ avoidRef, onTry }) {
  const [pos, setPos] = useState(null);
  const [gone, setGone] = useState(false);
  const [label, setLabel] = useState(LABELS[0]);
  const btn = useRef(null);
  const tries = useRef(0);
  const last = useRef(0);
  const posRef = useRef(null);
  posRef.current = pos;

  const escape = (e) => {
    if (e && e.cancelable && e.type !== 'touchstart') e.preventDefault();
    if (e) e.stopPropagation();
    const now = performance.now();
    if (now - last.current < 180 || gone) return;
    last.current = now;
    const el = btn.current;
    if (!el) return;
    const cur = el.getBoundingClientRect();
    const w = cur.width;
    const h = cur.height;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const avoid = avoidRef?.current?.getBoundingClientRect();
    let x = 10;
    let y = 80;
    for (let i = 0; i < 30; i++) {
      x = rand(10, Math.max(12, vw - w - 10));
      y = rand(90, Math.max(92, vh - h - 70));
      const far = Math.hypot(x - cur.left, y - cur.top) > Math.min(vw, vh) * 0.28;
      const hitsYes = avoid && x < avoid.right + 24 && x + w > avoid.left - 24 && y < avoid.bottom + 24 && y + h > avoid.top - 24;
      if (far && !hitsYes) break;
    }
    floatFrom(cur.left + w / 2, cur.top + h / 2, ['💨', '😜', '💨'], 3);

    if (!posRef.current) {
      // Pin it where it is first, then let it fly on the next frame.
      setPos({ x: cur.left, y: cur.top, instant: true });
      requestAnimationFrame(() => requestAnimationFrame(() => setPos({ x, y })));
    } else {
      setPos({ x, y });
    }
    tries.current += 1;
    const n = tries.current;
    setLabel(LABELS[Math.min(n, LABELS.length - 1)]);
    onTry?.(n);
    if (n >= MAX_TRIES) setTimeout(() => setGone(true), 350);
  };

  // If a mouse gets close, it panics and runs before it can even be hovered.
  useEffect(() => {
    const onMove = (e) => {
      if (e.pointerType !== 'mouse' || !btn.current || gone) return;
      const r = btn.current.getBoundingClientRect();
      const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right);
      const dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
      if (Math.hypot(dx, dy) < 26) escape();
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  });

  // Keep it on screen if the window is resized while it's loose.
  useEffect(() => {
    const onResize = () => setPos((p) => (p ? { x: Math.min(p.x, window.innerWidth - 120), y: Math.min(p.y, window.innerHeight - 70) } : p));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const scale = Math.max(0.62, 1 - tries.current * 0.035);

  const button = (
    <button
      ref={btn}
      type="button"
      className={`btn btn-no ${pos ? 'is-loose' : ''} ${gone ? 'is-gone' : ''}`}
      style={pos ? { left: pos.x, top: pos.y, transform: `scale(${scale}) rotate(${(tries.current % 2 ? -1 : 1) * 6}deg)`, transition: pos.instant ? 'none' : undefined } : undefined}
      onMouseEnter={escape}
      onPointerDown={escape}
      onTouchStart={escape}
      onClick={escape}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') escape(e); }}
      aria-label="No (good luck)"
    >
      {label}
    </button>
  );

  if (gone) {
    return <span className="no-left">(the NO button has left the chat 👋)</span>;
  }
  if (!pos) return button;
  return (
    <>
      <span className="btn btn-no no-ghost" aria-hidden="true">NO 🙄</span>
      {createPortal(button, document.body)}
    </>
  );
}
