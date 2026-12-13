import { useState, useCallback } from 'react';

// Strip trailing slash so callers don't need to worry about it.
const BASE_URL = (import.meta.env.VITE_JUDGE0_BASE_URL ?? '').replace(/\/$/, '');
const TOKEN = import.meta.env.VITE_JUDGE0_TOKEN ?? '';

// Judge0 status IDs — authoritative list from https://docs.judge0.com
export const JUDGE0_STATUS = {
  1: 'In Queue',
  2: 'Processing',
  3: 'Accepted',
  4: 'Wrong Answer',
  5: 'Time Limit Exceeded',
  6: 'Compilation Error',
  7: 'Runtime Error (SIGSEGV)',
  8: 'Runtime Error (SIGXFSZ)',
  9: 'Runtime Error (SIGFPE)',
  10: 'Runtime Error (SIGABRT)',
  11: 'Runtime Error (NZEC)',
  12: 'Runtime Error (Other)',
  13: 'Internal Error',
  14: 'Exec Format Error',
};

export function useJudge0() {
  const [output, setOutput] = useState(null);
  const [status, setStatus] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState(null);
  const [time, setTime] = useState(null);
  const [memory, setMemory] = useState(null);

  const run = useCallback(async ({ sourceCode, languageId, stdin = '' }) => {
    // Guard: no URL configured (user hasn't created .env yet)
    if (!BASE_URL) {
      setStatus(null);
      setOutput(null);
      setTime(null);
      setMemory(null);
      setError(
        'Judge0 URL not configured.\n' +
          'Copy .env.example to .env and set VITE_JUDGE0_BASE_URL to your Judge0 host URL.\n' +
          'Then restart the dev server.'
      );
      return;
    }

    // Guard: language has no Judge0 ID (BASIC, COBOL, Forth, Logo)
    if (!languageId) {
      setStatus(null);
      setOutput(null);
      setTime(null);
      setMemory(null);
      setError(
        'This language does not have a Judge0 ID configured yet.\n' +
          'Run GET /languages on your Judge0 instance to find the correct ID,\n' +
          'then update languageConfig.js.'
      );
      return;
    }

    setIsRunning(true);
    setOutput(null);
    setStatus(null);
    setError(null);
    setTime(null);
    setMemory(null);

    try {
      const headers = { 'Content-Type': 'application/json', Accept: 'application/json' };
      if (TOKEN) headers['X-Auth-Token'] = TOKEN;

      const res = await fetch(`${BASE_URL}/submissions?base64_encoded=false&wait=true`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ source_code: sourceCode, language_id: languageId, stdin }),
      });

      if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`Judge0 HTTP ${res.status}${text ? ': ' + text.slice(0, 200) : ''}`);
      }

      const data = await res.json();
      const statusId = data.status?.id;
      const statusDesc =
        data.status?.description ?? JUDGE0_STATUS[statusId] ?? `Status ${statusId}`;

      setStatus({ id: statusId, description: statusDesc });
      setOutput(data.stdout ?? null);
      // Judge0 returns time in seconds (string) and memory in kilobytes (number)
      setTime(data.time ?? null);
      setMemory(data.memory ?? null);

      // Surface the right error payload for each failure class
      if (statusId === 6) {
        setError(data.compile_output?.trim() || 'Compilation failed — no output from compiler.');
      } else if (statusId >= 7 && statusId <= 12) {
        setError(data.stderr?.trim() || `Runtime error (status ${statusId}).`);
      } else if (statusId === 13 || statusId === 14) {
        setError(data.message?.trim() || `Internal Judge0 error (status ${statusId}).`);
      }
    } catch (err) {
      setError(err.message ?? 'Network error — is Judge0 reachable?');
      setStatus(null);
    } finally {
      setIsRunning(false);
    }
  }, []);

  const clear = useCallback(() => {
    setOutput(null);
    setStatus(null);
    setError(null);
    setTime(null);
    setMemory(null);
  }, []);

  return { run, clear, output, status, isRunning, error, time, memory };
}

