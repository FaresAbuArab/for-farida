const LABELS = ['Date?', 'Food', 'Fun', 'Sweet', 'Corn', 'Plan'];

export default function Progress({ done, total = 6 }) {
  const pct = Math.min(100, (done / total) * 100);
  return (
    <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} aria-label="Date planning progress">
      <div className="progress-top">
        <span className="progress-title">Date planning in progress…</span>
        <span className="progress-count">{done}/{total} 💗</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: pct + '%' }} />
        <span className="progress-runner" style={{ left: `calc(${pct}% - 14px)` }}>🏃‍♀️</span>
        <span className="progress-goal">💑</span>
      </div>
      <div className="progress-hearts">
        {LABELS.map((l, i) => (
          <span key={l} className={`ph ${i < done ? 'on' : ''} ${i === done ? 'now' : ''}`}>
            <span className="ph-icon">{i < done ? '💗' : '🤍'}</span>
            <span className="ph-label">{l}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
