import { useEffect, useRef, useState } from 'react';

const RANDOM_NOTES = [
  'psst… you’re really cute 🫣',
  'I’m smiling at my screen right now, just so you know',
  'fun fact: you’re my favorite notification 📱💗',
  'reminder: drink water, you’re precious 💧',
  'I hope you’re smiling (I am) 😊',
  'this website is 90% love and 10% panic',
  'no pressure but you’re the best thing ever',
  'every answer you pick is the right one (except NO)',
  'you + me = my favorite equation 🧮',
  'currently: thinking about you. as usual.',
];

export default function LoveToasts({ enabled }) {
  const [items, setItems] = useState([]);
  const id = useRef(0);

  const push = (text) => {
    const key = ++id.current;
    setItems((list) => [...list.slice(-1), { key, text }]);
    setTimeout(() => setItems((list) => list.filter((t) => t.key !== key)), 4600);
  };

  // Messages sent from anywhere via toast()
  useEffect(() => {
    const onToast = (e) => push(e.detail);
    window.addEventListener('lovetoast', onToast);
    return () => window.removeEventListener('lovetoast', onToast);
  }, []);

  // Random little love notes popping up
  useEffect(() => {
    if (!enabled) return undefined;
    let timer;
    const bag = [...RANDOM_NOTES].sort(() => Math.random() - 0.5);
    const schedule = () => {
      timer = setTimeout(() => {
        push(bag.length ? bag.pop() : RANDOM_NOTES[Math.floor(Math.random() * RANDOM_NOTES.length)]);
        schedule();
      }, 13000 + Math.random() * 9000);
    };
    schedule();
    return () => clearTimeout(timer);
  }, [enabled]);

  return (
    <div className="toasts" aria-live="polite">
      {items.map((t) => (
        <div key={t.key} className="toast">
          <span className="toast-heart">💌</span> {t.text}
        </div>
      ))}
    </div>
  );
}
