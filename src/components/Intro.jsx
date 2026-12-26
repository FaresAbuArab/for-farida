import { useRef, useState } from 'react';
import { Envelope, Squiggle } from './Doodles.jsx';
import { centerOf, floatFrom, sparkleBurst, toast } from '../fx.js';

const TITLE = 'My lovely Farida';

export default function Intro({ onStart }) {
  const [open, setOpen] = useState(false);
  const [taps, setTaps] = useState(0);
  const btn = useRef(null);

  const tapTitle = (e) => {
    const n = taps + 1;
    setTaps(n);
    floatFrom(e.clientX, e.clientY, ['💗', '💕'], 3);
    if (n === 5) toast('Okay okay, you’re lovely, I get it — I literally wrote it 😳');
    if (n === 12) toast('You’ve tapped your own name 12 times. Self-love queen 👑');
  };

  const start = () => {
    if (open) return;
    setOpen(true);
    const { x, y } = centerOf(btn.current);
    sparkleBurst(x, y, 16);
    floatFrom(x, y, ['💌', '💗', '💕', '🌸'], 12);
    setTimeout(onStart, 1300);
  };

  return (
    <section className="intro">
      <div className="intro-envelope">
        <Envelope open={open} />
      </div>

      <h1 className="intro-title" onClick={tapTitle}>
        {TITLE.split(' ').map((word, w, words) => {
          const offset = words.slice(0, w).join(' ').length + (w ? 1 : 0);
          return (
            <span key={w} className="word">
              {word.split('').map((ch, i) => (
                <span key={i} className="letter" style={{ animationDelay: 0.25 + (offset + i) * 0.07 + 's' }}>{ch}</span>
              ))}
              {w === words.length - 1 && (
                <span className="letter heart-letter" style={{ animationDelay: 0.25 + TITLE.length * 0.07 + 's' }}>💗</span>
              )}
              {w < words.length - 1 && ' '}
            </span>
          );
        })}
      </h1>
      <Squiggle className="intro-squiggle" />

      <p className="intro-sub">I have a very important question for you…</p>
      <p className="intro-tiny">(made with way too much love and slightly too little sleep)</p>

      <button ref={btn} className="btn btn-main intro-btn" onClick={start}>
        Let’s find out! 💌
      </button>
    </section>
  );
}
