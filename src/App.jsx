import { useCallback, useEffect, useRef, useState } from 'react';
import Background from './components/Background.jsx';
import Intro from './components/Intro.jsx';
import Progress from './components/Progress.jsx';
import QuestionScreen from './components/QuestionScreen.jsx';
import Interlude from './components/Interlude.jsx';
import FinalScreen from './components/FinalScreen.jsx';
import LoveToasts from './components/LoveToasts.jsx';
import LoveBug from './components/LoveBug.jsx';
import { QUESTIONS, INTERLUDES } from './questions.js';
import { emojiRain, heartTrail, sparkleBurst, toast } from './fx.js';

const SECRET_WORDS = {
  farida: () => { emojiRain(['💗', '💖', '💕', '🌸'], 40); toast('You typed the most beautiful name in the world 💗'); },
  love: () => { emojiRain(['❤️', '💌', '💘'], 30); toast('Love detected. Deploying hearts ❤️'); },
  corn: () => { emojiRain(['🌽', '🍿'], 30); toast('🌽 THE CORN HAS BEEN SUMMONED 🌽'); },
  kiss: () => { emojiRain(['💋', '😘'], 30); toast('Kiss received and returned 😘'); },
};

export default function App() {
  const [screen, setScreen] = useState({ type: 'intro' });
  const [answers, setAnswers] = useState({});
  const [leaving, setLeaving] = useState(false);
  const typed = useRef('');

  const go = useCallback((next) => {
    setLeaving(true);
    setTimeout(() => {
      setScreen(next);
      setLeaving(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 420);
  }, []);

  // Sparkles on every tap, hearts trailing the mouse, secret words on the keyboard.
  useEffect(() => {
    const onDown = (e) => sparkleBurst(e.clientX, e.clientY, 6);
    const onMove = (e) => { if (e.pointerType === 'mouse') heartTrail(e.clientX, e.clientY); };
    const onKey = (e) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key.length !== 1) return;
      typed.current = (typed.current + e.key.toLowerCase()).slice(-12);
      for (const w of Object.keys(SECRET_WORDS)) {
        if (typed.current.endsWith(w)) { SECRET_WORDS[w](); typed.current = ''; }
      }
    };
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const answered = Object.keys(answers).length;
  let content = null;
  let key = screen.type;

  if (screen.type === 'intro') {
    content = <Intro onStart={() => go({ type: 'q', i: 0 })} />;
  } else if (screen.type === 'q') {
    const q = QUESTIONS[screen.i];
    key = 'q' + screen.i;
    content = (
      <QuestionScreen
        q={q}
        index={screen.i}
        total={QUESTIONS.length}
        onAnswer={(a) => setAnswers((prev) => ({ ...prev, [q.id]: a }))}
        onContinue={() => go({ type: 'interlude', i: screen.i })}
      />
    );
  } else if (screen.type === 'interlude') {
    const finale = screen.i === QUESTIONS.length - 1;
    key = 'i' + screen.i;
    content = (
      <Interlude
        text={INTERLUDES[screen.i]}
        finale={finale}
        duration={finale ? 3400 : 1700}
        onDone={() => go(finale ? { type: 'final' } : { type: 'q', i: screen.i + 1 })}
      />
    );
  } else {
    content = <FinalScreen answers={answers} />;
  }

  const showProgress = screen.type === 'q' || screen.type === 'interlude';

  return (
    <>
      <Background />
      <main className={`stage stage-${screen.type}`}>
        {showProgress && <Progress done={answered} total={QUESTIONS.length} />}
        <div key={key} className={`screen ${leaving ? 'leaving' : 'entering'}`}>
          {content}
        </div>
      </main>
      <LoveBug />
      <LoveToasts enabled={screen.type !== 'intro'} />
    </>
  );
}
