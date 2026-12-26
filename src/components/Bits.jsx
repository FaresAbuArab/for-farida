import { useEffect, useState } from 'react';
import { floatFrom, sparkleBurst } from '../fx.js';

// Types text out letter by letter (emoji-safe).
export function Typewriter({ text, speed = 28, onDone }) {
  const chars = Array.from(text);
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { setN(chars.length); onDone?.(); return undefined; }
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setN(i);
      if (i >= chars.length) { clearInterval(t); onDone?.(); }
    }, speed);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);
  return (
    <span className="typewriter" aria-label={text}>
      <span aria-hidden="true">{chars.slice(0, n).join('')}</span>
      {n < chars.length && <span className="caret" aria-hidden="true">|</span>}
    </span>
  );
}

// A little gift box that opens into a love note.
export function GiftBox({ note }) {
  const [state, setState] = useState('closed'); // closed -> shaking -> open
  const open = (e) => {
    if (state !== 'closed') return;
    setState('shaking');
    const x = e.clientX || window.innerWidth / 2;
    const y = e.clientY || window.innerHeight / 2;
    setTimeout(() => {
      setState('open');
      sparkleBurst(x, y, 14);
      floatFrom(x, y, ['💗', '💌', '✨'], 8);
    }, 650);
  };
  if (state === 'open') {
    return (
      <div className="gift-note">
        <span className="gift-note-pin">📌</span>
        <p>{note}</p>
      </div>
    );
  }
  return (
    <button className={`gift ${state}`} onClick={open} aria-label="Open your little surprise">
      <span className="gift-box">🎁</span>
      <span className="gift-label">a tiny surprise for you — tap me!</span>
    </button>
  );
}
