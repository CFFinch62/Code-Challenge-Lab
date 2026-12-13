export default function OutputPanel({ output, status, isRunning, error, time, memory, onClear }) {
  const statusId = status?.id;

  // Map status ID to a CSS modifier class for colour-coding
  const statusClass =
    statusId === 3
      ? 'accepted'
      : statusId === 5
        ? 'tle'
        : statusId === 6 || (statusId >= 7 && statusId <= 12)
          ? 'error'
          : statusId != null
            ? 'other'
            : '';

  const hasStdout = output != null && output.length > 0;
  const hasError = Boolean(error);
  const hasAnyResult = status || hasStdout || hasError;

  /* ── Running ── */
  if (isRunning) {
    return (
      <div className="output-panel running">
        <div className="output-status-bar">
          <span className="output-running-label">⏳ Running…</span>
        </div>
      </div>
    );
  }

  /* ── Empty (never run yet) ── */
  if (!hasAnyResult) {
    return (
      <div className="output-panel empty">
        <span className="output-hint">Run your code to see output here.</span>
      </div>
    );
  }

  /* ── Result ── */
  return (
    <div className="output-panel">
      {/* Toolbar — always visible so user can clear */}
      <div className="output-toolbar">
        <span className="output-toolbar-label">Output</span>
        <button className="clear-btn" onClick={onClear} title="Clear output">✕ Clear</button>
      </div>

      {/* Status bar */}
      {status && (
        <div className={`output-status-bar ${statusClass}`}>
          <span className="output-status-label">{status.description}</span>
          {(time != null || memory != null) && (
            <span className="output-stats">
              {time != null && <span title="Execution time">{parseFloat(time).toFixed(3)} s</span>}
              {memory != null && <span title="Memory used">{memory} KB</span>}
            </span>
          )}
        </div>
      )}

      {/* Compiler / runtime error block */}
      {hasError && <pre className="output-error">{error}</pre>}

      {/* Standard output */}
      {hasStdout && <pre className="output-content">{output}</pre>}

      {/* Ran but produced no stdout and no error */}
      {!hasStdout && !hasError && status && (
        <span className="output-hint">Program ran — no output produced.</span>
      )}
    </div>
  );
}
