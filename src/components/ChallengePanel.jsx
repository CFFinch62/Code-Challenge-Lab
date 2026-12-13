import { TIER_META } from '../utils/languageConfig';

export default function ChallengePanel({ challenge }) {
  if (!challenge) return <div className="challenge-panel empty">Select a challenge.</div>;

  const meta = TIER_META[challenge.tier];

  return (
    <div className="challenge-panel">
      <div className="challenge-header">
        <span className="tier-badge" style={{ backgroundColor: meta.color }}>
          Tier {challenge.tier}
        </span>
        <h2>
          #{challenge.number} — {challenge.title}
        </h2>
      </div>

      <p className="challenge-description">{challenge.description}</p>

      <div className="expected-output-block">
        <h3>Expected Output</h3>
        <pre className="expected-output">
          {challenge.expected_output || '(no output required)'}
        </pre>
      </div>

      {challenge.language_notes && (
        <div className="language-notes">
          <strong>💡 Language Notes:</strong> {challenge.language_notes}
        </div>
      )}
    </div>
  );
}

