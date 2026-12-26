import { useEffect, useRef, useState } from 'react';
import ChristmasTree from './ChristmasTree.jsx';
import { Heart, Squiggle } from './Doodles.jsx';
import { confetti, emojiRain, floatFrom, centerOf } from '../fx.js';

export function buildItinerary(a) {
  return [
    { icon: '🎓', label: 'After university', value: a.plan?.summary },
    { icon: a.food?.emoji || '🍽️', label: 'Food', value: a.food?.summary },
    { icon: a.activity?.emoji || '🕹️', label: 'Activity', value: a.activity?.summary },
    { icon: a.sweet?.optionId === 'both' ? '💗' : a.sweet?.emoji || '🍰', label: 'Something sweet', value: a.sweet?.summary },
    { icon: '🌽', label: 'Radwan Corn', value: a.corn?.summary },
  ].map((it) => ({ ...it, value: it.value || 'To be decided together 💗' }));
}

// Timeline (ms) for each step of the finale.
const ITEM_START = 1300;
const ITEM_GAP = 1100;
const T_MESSAGE = ITEM_START + ITEM_GAP * 5 + 300;
const T_TREE = T_MESSAGE + 1900;
const T_SEEYOU = T_TREE + 5600;
const T_KISS = T_SEEYOU + 1700;

export default function FinalScreen({ answers }) {
  const items = buildItinerary(answers);
  const [step, setStep] = useState(0);
  const [copied, setCopied] = useState('');
  const refs = useRef({});

  useEffect(() => {
    confetti({ count: 240 });
    const t2 = setTimeout(() => confetti({ count: 140 }), 1100);
    const times = [...items.map((_, i) => ITEM_START + i * ITEM_GAP), T_MESSAGE, T_TREE, T_SEEYOU, T_KISS];
    const timers = times.map((t, i) => setTimeout(() => setStep(i + 1), t));
    return () => { clearTimeout(t2); timers.forEach(clearTimeout); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Gently follow the story as it unfolds.
  useEffect(() => {
    const el = refs.current[step];
    if (!el) return;
    const r = el.getBoundingClientRect();
    const big = r.height > window.innerHeight * 0.6;
    if (r.bottom > window.innerHeight - 20 || r.top < 0) {
      el.scrollIntoView({ behavior: 'smooth', block: big ? 'end' : 'center' });
    }
    if (step === 10) {
      emojiRain(['💋', '💗', '😘', '💕'], 36);
      const { x, y } = centerOf(el);
      floatFrom(x, y, ['💋', '💗'], 10);
    }
  }, [step]);

  const setRef = (i) => (el) => { refs.current[i] = el; };

  const copyPlan = async () => {
    const text = [
      'Our date ✨ (planned by Farida 💗)',
      ...items.map((it, i) => `${i + 1}. ${it.icon} ${it.label}: ${it.value}`),
      'It’s a date!! 😘',
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied('Copied! Now send it to me 💌');
    } catch {
      setCopied('Couldn’t copy — screenshot it and send it to me 📸');
    }
  };

  return (
    <section className="final">
      <h1 className="final-title">
        {'IT’S A DATE, FARIDA!!'.split(' ').map((w, i) => (
          <span key={i} className="final-word" style={{ animationDelay: i * 0.18 + 's' }}>{w}&nbsp;</span>
        ))}
        <span className="final-word final-heart" style={{ animationDelay: '0.8s' }}>💗</span>
      </h1>
      <Squiggle width={240} className="final-squiggle" />

      <div className="card itinerary">
        <div className="stamp stamp-confirmed">CONFIRMED ✅ this week</div>
        <p className="itin-intro">Our date together will be…</p>
        <ol className="itin-list">
          {items.map((it, i) => (
            <li key={it.label} ref={setRef(i + 1)} className={`itin-item ${step > i ? 'show' : ''}`}>
              <span className="itin-num">{i + 1}</span>
              <span className="itin-icon">{it.icon}</span>
              <span className="itin-text">
                <span className="itin-label">{it.label}</span>
                <span className="itin-value">{it.value}</span>
              </span>
              <Heart size={18} className="itin-heart" />
            </li>
          ))}
        </ol>
        <div className={`itin-actions ${step >= 5 ? 'show' : ''}`}>
          <button className="btn btn-ghost btn-small" onClick={copyPlan}>Copy our plan 📋</button>
          {copied && <span className="copied">{copied}</span>}
        </div>
      </div>

      <p ref={setRef(6)} className={`final-message ${step >= 6 ? 'show' : ''}`}>
        Whatever we end up doing, as long as it’s with you, it’s my favorite plan. ❤️
      </p>

      <div ref={setRef(7)} className={`tree-slot ${step >= 7 ? 'show' : ''}`}>
        {step >= 7 && <ChristmasTree />}
      </div>

      <p ref={setRef(8)} className={`see-you ${step >= 8 ? 'show' : ''}`}>
        Can’t wait to see you, my love.
      </p>

      <div ref={setRef(9)} className={`kiss-wrap ${step >= 9 ? 'show' : ''}`}>
        {step >= 9 && <KissRef onMount={(el) => { refs.current[10] = el; setTimeout(() => setStep(10), 60); }} />}
      </div>
    </section>
  );
}

function KissRef({ onMount }) {
  const ref = useRef(null);
  useEffect(() => { onMount(ref.current); /* eslint-disable-next-line */ }, []);
  const blow = (e) => {
    const { x, y } = centerOf(e.currentTarget);
    floatFrom(x, y, ['💋', '💗', '💕', '😘'], 10);
  };
  return (
    <div ref={ref} className="kiss-inner">
      <p className="kiss-pre">…and one last thing</p>
      <button className="kiss" onClick={blow} aria-label="A winking face blowing you a kiss">
        <span className="kiss-face">😘</span>
        <span className="kiss-lips l1">💋</span>
        <span className="kiss-lips l2">💋</span>
        <span className="kiss-lips l3">💗</span>
      </button>
    </div>
  );
}
