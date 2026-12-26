// Hand-drawn style SVG doodles used across the site.

export function Flower({ size = 48, petal = '#ffb3c8', center = '#ffd166', stem = false, className = '', style }) {
  const petals = [0, 72, 144, 216, 288];
  return (
    <svg className={className} style={style} width={size} height={stem ? size * 1.9 : size} viewBox={`0 0 60 ${stem ? 114 : 60}`} aria-hidden="true">
      {stem && (
        <g stroke="#7fbf8e" strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M30 40 C 28 65, 34 85, 30 112" />
          <path d="M31 78 C 42 70, 50 72, 54 66 C 46 64, 38 68, 31 78 Z" fill="#a8dcb3" />
          <path d="M29 92 C 18 86, 10 88, 6 82 C 14 80, 22 84, 29 92 Z" fill="#a8dcb3" />
        </g>
      )}
      <g transform="translate(30 30)">
        {petals.map((a) => (
          <ellipse key={a} cx="0" cy="-13" rx="9" ry="14" fill={petal} stroke="#d9668b" strokeWidth="1.3" transform={`rotate(${a})`} />
        ))}
        <circle r="8" fill={center} stroke="#d9a24a" strokeWidth="1.3" />
        <circle r="2" cx="-2" cy="-2" fill="#fff" opacity=".7" />
      </g>
    </svg>
  );
}

export function Tulip({ size = 44, color = '#ff8fb1', className = '', style }) {
  return (
    <svg className={className} style={style} width={size} height={size * 2} viewBox="0 0 50 100" aria-hidden="true">
      <g stroke="#7fbf8e" strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M25 38 C 24 60, 27 78, 25 98" />
        <path d="M26 72 C 38 62, 44 50, 46 40 C 36 48, 28 58, 26 72 Z" fill="#a8dcb3" />
      </g>
      <path d="M10 14 L16 22 L25 8 L34 22 L40 14 C 42 30, 38 40, 25 42 C 12 40, 8 30, 10 14 Z" fill={color} stroke="#c94f78" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M17 26 C 18 32, 21 36, 25 37" stroke="#fff" strokeWidth="2" fill="none" opacity=".6" strokeLinecap="round" />
    </svg>
  );
}

export function Heart({ size = 24, color = '#ff6b9a', className = '', style }) {
  return (
    <svg className={className} style={style} width={size} height={size} viewBox="0 0 32 30" aria-hidden="true">
      <path d="M16 28 C 6 20, 1 14, 2 8.5 C 3 3.5, 9 1, 13 4.5 C 14.5 5.8, 15.4 7, 16 8.3 C 16.6 7, 17.5 5.8, 19 4.5 C 23 1, 29 3.5, 30 8.5 C 31 14, 26 20, 16 28 Z" fill={color} stroke="#c2365f" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M7 9 C 7.5 6.5, 9.5 5.5, 11 6" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity=".75" />
    </svg>
  );
}

export function Squiggle({ width = 220, color = '#ff6b9a', className = '' }) {
  return (
    <svg className={`squiggle ${className}`} width={width} height="18" viewBox="0 0 220 18" aria-hidden="true">
      <path d="M4 10 C 24 2, 40 16, 60 9 S 98 3, 116 10 S 152 16, 172 8 S 204 4, 216 10" stroke={color} strokeWidth="3.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Envelope({ open = false }) {
  return (
    <svg className={`envelope ${open ? 'is-open' : ''}`} viewBox="0 0 200 150" aria-hidden="true">
      <g className="env-letter">
        <rect x="30" y="30" width="140" height="100" rx="8" fill="#fffdf8" stroke="#e7b6c4" strokeWidth="2" />
        <path d="M50 58 H150 M50 74 H138 M50 90 H146" stroke="#f3c6d4" strokeWidth="4" strokeLinecap="round" />
        <path d="M100 112 C 92 106, 88 102, 88 98 C 88 94, 94 92, 100 97 C 106 92, 112 94, 112 98 C 112 102, 108 106, 100 112 Z" fill="#ff6b9a" />
      </g>
      <path d="M14 56 L100 116 L186 56 V138 A8 8 0 0 1 178 146 H22 A8 8 0 0 1 14 138 Z" fill="#ffd3df" stroke="#d9668b" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M14 138 L80 96 M186 138 L120 96" stroke="#d9668b" strokeWidth="2" opacity=".6" />
      <path className="env-flap" d="M14 56 L100 116 L186 56 L186 52 A6 6 0 0 0 180 46 H20 A6 6 0 0 0 14 52 Z" fill="#ffc2d4" stroke="#d9668b" strokeWidth="2.5" strokeLinejoin="round" />
      <g className="env-seal">
        <circle cx="100" cy="104" r="15" fill="#e63950" stroke="#b5203a" strokeWidth="2" />
        <path d="M100 112 C 94 108, 91 105, 91 101.5 C 91 98.5, 95.5 97, 100 101 C 104.5 97, 109 98.5, 109 101.5 C 109 105, 106 108, 100 112 Z" fill="#ffd3df" />
      </g>
    </svg>
  );
}

// A little corn character with a face, for the Radwan Corn question.
export function CornBuddy({ size = 110, sad = false, className = '', onClick }) {
  return (
    <svg className={className} onClick={onClick} width={size} height={size * 1.4} viewBox="0 0 100 140" role={onClick ? 'button' : undefined} aria-label={onClick ? 'A dancing corn. Tap it!' : undefined}>
      <path d="M50 132 C 26 122, 14 96, 20 70 C 30 92, 42 104, 50 112 Z" fill="#8fd19e" stroke="#4f9a63" strokeWidth="2" strokeLinejoin="round" />
      <path d="M50 132 C 74 122, 86 96, 80 70 C 70 92, 58 104, 50 112 Z" fill="#7cc48d" stroke="#4f9a63" strokeWidth="2" strokeLinejoin="round" />
      <path d="M50 8 C 72 8, 78 40, 74 80 C 72 100, 62 116, 50 118 C 38 116, 28 100, 26 80 C 22 40, 28 8, 50 8 Z" fill="#ffd84d" stroke="#d6a21e" strokeWidth="2.5" />
      {[20, 32, 44, 56, 68, 80, 92, 104].map((y) => (
        <path key={y} d={`M${32 + (y > 90 ? 6 : 0)} ${y} Q 50 ${y + 4} ${68 - (y > 90 ? 6 : 0)} ${y}`} stroke="#e9b92e" strokeWidth="2" fill="none" opacity=".8" />
      ))}
      <circle cx="40" cy="56" r="4.2" fill="#4a2b1d" />
      <circle cx="60" cy="56" r="4.2" fill="#4a2b1d" />
      <circle cx="41.5" cy="54.5" r="1.4" fill="#fff" />
      <circle cx="61.5" cy="54.5" r="1.4" fill="#fff" />
      <ellipse cx="33" cy="66" rx="5" ry="3" fill="#ff9bb5" opacity=".75" />
      <ellipse cx="67" cy="66" rx="5" ry="3" fill="#ff9bb5" opacity=".75" />
      {sad ? (
        <>
          <path d="M43 72 Q 50 66 57 72" stroke="#4a2b1d" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path className="corn-tear" d="M60 62 C 58 66, 58 69, 60 70 C 62 69, 62 66, 60 62 Z" fill="#7cc7ff" />
        </>
      ) : (
        <path d="M42 68 Q 50 77 58 68" stroke="#4a2b1d" strokeWidth="2.5" fill="#ff8fa3" strokeLinecap="round" />
      )}
    </svg>
  );
}
