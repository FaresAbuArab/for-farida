import { useEffect, useState } from 'react';

const FINALE_STEPS = [
  'Booking the table 🍽️',
  'Charging up my competitive spirit ⚡',
  'Warming up the sweets 🍫',
  'Informing the corn 🌽',
  'Growing something magical… 🎄',
];

// A cute little "loading" screen between questions.
export default function Interlude({ text, duration, finale, onDone }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setTimeout(onDone, duration);
    const steps = finale ? FINALE_STEPS.map((_, i) => setTimeout(() => setN(i + 1), 350 + i * ((duration - 700) / FINALE_STEPS.length))) : [];
    return () => { clearTimeout(t); steps.forEach(clearTimeout); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="interlude" aria-live="polite">
      <div className="loader-heart">
        <span className="lh-heart">💗</span>
        <span className="lh-ring" />
      </div>
      <p className="interlude-text">{finale ? 'Putting together the perfect date…' : text}</p>
      {finale && (
        <ul className="finale-steps">
          {FINALE_STEPS.map((s, i) => (
            <li key={s} className={i < n ? 'done' : ''}>
              <span className="tick">{i < n ? '✓' : '○'}</span> {s}
            </li>
          ))}
        </ul>
      )}
      <div className="interlude-bar">
        <span style={{ animationDuration: duration + 'ms' }} />
      </div>
      <p className="interlude-tiny">loading love… {finale ? '100%' : '♥'}</p>
    </section>
  );
}
