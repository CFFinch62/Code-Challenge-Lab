export default function ProgressBar({ completed, total = 50 }) {
  const count = Object.values(completed ?? {}).reduce(
    (sum, langs) => sum + (langs.length > 0 ? 1 : 0),
    0
  );
  const pct = Math.round((count / total) * 100);

  return (
    <div className="progress-bar-wrapper" title={`${count} of ${total} challenges completed`}>
      <div className="progress-bar-track">
        <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="progress-label">
        {count} / {total} completed
      </span>
    </div>
  );
}

