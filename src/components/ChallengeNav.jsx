import { TIER_META } from '../utils/languageConfig';

const TIER_RANGES = {
  1: [1, 10],
  2: [11, 20],
  3: [21, 30],
  4: [31, 40],
  5: [41, 50],
};

export default function ChallengeNav({ challenges, selectedNumber, onSelect, completed = {} }) {
  return (
    <nav className="challenge-nav">
      {Object.entries(TIER_RANGES).map(([tier, [start, end]]) => {
        const meta = TIER_META[tier];
        const tierChallenges = challenges.filter(
          (c) => c.number >= start && c.number <= end
        );
        return (
          <div key={tier} className="tier-group">
            <div className="tier-label" style={{ borderLeftColor: meta.color }}>
              {meta.label}
            </div>
            <ul>
              {tierChallenges.map((c) => {
                const solvedLangs = completed[String(c.number)] ?? [];
                const solvedCount = solvedLangs.length;
                const isSolved = solvedCount > 0;
                return (
                  <li key={c.number}>
                    <button
                      className={`nav-item ${c.number === selectedNumber ? 'active' : ''}`}
                      onClick={() => onSelect(c.number)}
                    >
                      <span className="nav-num">#{c.number}</span>
                      <span className="nav-title">{c.title}</span>
                      {isSolved && (
                        <span
                          className="nav-badge"
                          title={`Solved in ${solvedCount} language${solvedCount > 1 ? 's' : ''}: ${solvedLangs.join(', ')}`}
                        >
                          {solvedCount > 1 ? `✓${solvedCount}` : '✓'}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}

