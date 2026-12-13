import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

const DEFAULT_PROGRESS = { completed: {} };

export function useProgress() {
  const [progress, setProgress] = useLocalStorage('ccl_progress', DEFAULT_PROGRESS);

  // completed: { "1": ["python", "lua"], "5": ["python"] }
  const completed = progress.completed ?? {};

  const markComplete = useCallback((challengeNumber, langSlug) => {
    const key = String(challengeNumber);
    setProgress((prev) => {
      const existing = prev.completed?.[key] ?? [];
      if (existing.includes(langSlug)) return prev; // already marked
      return {
        ...prev,
        completed: { ...prev.completed, [key]: [...existing, langSlug] },
      };
    });
  }, [setProgress]);

  const markIncomplete = useCallback((challengeNumber, langSlug) => {
    const key = String(challengeNumber);
    setProgress((prev) => {
      const existing = prev.completed?.[key] ?? [];
      if (!existing.includes(langSlug)) return prev; // nothing to remove
      const filtered = existing.filter((s) => s !== langSlug);
      const next = { ...prev.completed };
      if (filtered.length === 0) {
        delete next[key];
      } else {
        next[key] = filtered;
      }
      return { ...prev, completed: next };
    });
  }, [setProgress]);

  const isComplete = useCallback((challengeNumber, langSlug) => {
    const key = String(challengeNumber);
    return (completed[key] ?? []).includes(langSlug);
  }, [completed]);

  // Number of challenges solved in at least one language
  const totalCount = Object.values(completed).filter((langs) => langs.length > 0).length;

  return { completed, markComplete, markIncomplete, isComplete, totalCount };
}

