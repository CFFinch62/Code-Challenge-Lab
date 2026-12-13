export default function HonorButtons({ challengeNumber, language, isComplete, onMark }) {
  return (
    <div className="honor-buttons">
      <button
        className={`honor-btn got-it ${isComplete ? 'active' : ''}`}
        onClick={() => onMark(true)}
        title="Mark this challenge as solved in this language"
      >
        ✓ Got it!
      </button>
      <button
        className={`honor-btn not-yet ${!isComplete ? 'active' : ''}`}
        onClick={() => onMark(false)}
        title="Mark this challenge as not yet solved"
      >
        ✗ Not yet
      </button>
    </div>
  );
}

