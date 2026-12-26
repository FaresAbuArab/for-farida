import { useState } from 'react';
import { floatFrom, toast } from '../fx.js';

// Easter egg: a tiny ladybug that wanders along the bottom of the screen.
export default function LoveBug() {
  const [found, setFound] = useState(0);
  const lines = [
    'You found the love bug! 🐞 It says: I like you a lot. Like, a LOT.',
    'The love bug again?! It says you’re its favorite human 🐞💗',
    'Okay the love bug is officially obsessed with you. Same, honestly.',
  ];
  const onTap = (e) => {
    floatFrom(e.clientX, e.clientY, ['💗', '🐞', '✨'], 8);
    toast(lines[Math.min(found, lines.length - 1)]);
    setFound((f) => f + 1);
  };
  return (
    <button className="lovebug" onClick={onTap} aria-label="A tiny ladybug. Tap it!">
      <span className="lovebug-body">🐞</span>
    </button>
  );
}
