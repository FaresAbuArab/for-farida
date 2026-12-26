import { useMemo } from 'react';
import { Flower, Tulip, Heart } from './Doodles.jsx';

const r = (a, b) => a + Math.random() * (b - a);
const HEART_COLORS = ['#ff8fb1', '#ffb3c8', '#ff6b9a', '#ffc9d9', '#e63950', '#9ad0ff'];
const PETAL_COLORS = ['#ffc2d4', '#ffd6e2', '#ffb3c8', '#fff0f5'];

export default function Background() {
  const hearts = useMemo(
    () => Array.from({ length: 16 }, (_, i) => ({
      left: r(0, 96), size: r(14, 34), dur: r(11, 22), delay: -r(0, 22),
      color: HEART_COLORS[i % HEART_COLORS.length], sway: r(-40, 40),
    })),
    []
  );
  const petals = useMemo(
    () => Array.from({ length: 16 }, (_, i) => ({
      left: r(0, 100), size: r(9, 16), dur: r(9, 17), delay: -r(0, 17),
      color: PETAL_COLORS[i % PETAL_COLORS.length], sway: r(40, 120),
    })),
    []
  );
  const sparkles = useMemo(
    () => Array.from({ length: 24 }, () => ({
      left: r(0, 100), top: r(0, 100), size: r(8, 16), dur: r(1.8, 3.6), delay: -r(0, 3),
    })),
    []
  );

  return (
    <div className="bg" aria-hidden="true">
      <div className="bg-blob b1" />
      <div className="bg-blob b2" />
      <div className="bg-blob b3" />

      {sparkles.map((s, i) => (
        <span key={'s' + i} className="bg-sparkle" style={{ left: s.left + '%', top: s.top + '%', fontSize: s.size, animationDuration: s.dur + 's', animationDelay: s.delay + 's' }}>
          ✦
        </span>
      ))}

      {hearts.map((h, i) => (
        <span key={'h' + i} className="bg-heart" style={{ left: h.left + '%', animationDuration: h.dur + 's', animationDelay: h.delay + 's', '--sway': h.sway + 'px' }}>
          <Heart size={h.size} color={h.color} />
        </span>
      ))}

      {petals.map((p, i) => (
        <span key={'p' + i} className="bg-petal" style={{ left: p.left + '%', width: p.size, height: p.size * 1.3, background: p.color, animationDuration: p.dur + 's', animationDelay: p.delay + 's', '--sway': p.sway + 'px' }} />
      ))}

      {/* Swaying flower garden in the corners */}
      <div className="garden garden-left">
        <Flower stem size={46} petal="#ffb3c8" className="sway" style={{ animationDelay: '-1s' }} />
        <Tulip size={34} color="#ff8fb1" className="sway" style={{ animationDelay: '-2.4s' }} />
        <Flower stem size={36} petal="#cfe8ff" center="#ffd166" className="sway" style={{ animationDelay: '-0.4s' }} />
      </div>
      <div className="garden garden-right">
        <Tulip size={30} color="#ffc2d4" className="sway" style={{ animationDelay: '-1.7s' }} />
        <Flower stem size={50} petal="#ff8fb1" center="#fff1a8" className="sway" style={{ animationDelay: '-3s' }} />
        <Tulip size={36} color="#e63950" className="sway" style={{ animationDelay: '-0.8s' }} />
      </div>
      <Flower size={34} petal="#ffd6e2" className="corner-flower cf1 spin-slow" />
      <Flower size={26} petal="#cfe8ff" className="corner-flower cf2 spin-slow" />
      <Flower size={22} petal="#ffb3c8" className="corner-flower cf3 spin-slow" />
    </div>
  );
}
