import { useState, useCallback, useEffect } from 'react';
import ChallengeNav from './components/ChallengeNav';
import ChallengePanel from './components/ChallengePanel';
import CodeEditor from './components/CodeEditor';
import LanguagePicker from './components/LanguagePicker';
import OutputPanel from './components/OutputPanel';
import HonorButtons from './components/HonorButtons';
import ProgressBar from './components/ProgressBar';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useJudge0 } from './hooks/useJudge0';
import { useProgress } from './hooks/useProgress';
import { LANGUAGES } from './utils/languageConfig';
import challengesRaw from './data/challenges_data.json';
import './App.css';

const CHALLENGES = challengesRaw;

export default function App() {
  const [settings, setSettings] = useLocalStorage('ccl_settings', {
    lastChallenge: 1,
    lastLanguage: 'python',
  });

  const [selectedNumber, setSelectedNumber] = useState(settings.lastChallenge ?? 1);
  const [selectedLang, setSelectedLang] = useState(settings.lastLanguage ?? 'python');

  // Code is stored per-challenge per-language in localStorage.
  // We use useState + two useEffects instead of useLocalStorage(dynamicKey)
  // because useState's initializer only runs once — it won't re-read when the key changes.
  const [code, setCode] = useState(() => {
    const key = `ccl_code_${settings.lastChallenge ?? 1}_${settings.lastLanguage ?? 'python'}`;
    try {
      const saved = window.localStorage.getItem(key);
      return saved ?? LANGUAGES[settings.lastLanguage ?? 'python']?.defaultCode ?? '';
    } catch {
      return LANGUAGES[settings.lastLanguage ?? 'python']?.defaultCode ?? '';
    }
  });

  // Re-read from localStorage whenever the challenge or language changes.
  useEffect(() => {
    const key = `ccl_code_${selectedNumber}_${selectedLang}`;
    try {
      const saved = window.localStorage.getItem(key);
      setCode(saved ?? LANGUAGES[selectedLang]?.defaultCode ?? '');
    } catch {
      setCode(LANGUAGES[selectedLang]?.defaultCode ?? '');
    }
  }, [selectedNumber, selectedLang]);

  // Debounced auto-save: write to localStorage 500 ms after the user stops typing.
  useEffect(() => {
    const key = `ccl_code_${selectedNumber}_${selectedLang}`;
    const timer = setTimeout(() => {
      try {
        window.localStorage.setItem(key, code);
      } catch { /* quota exceeded — silently ignore */ }
    }, 500);
    return () => clearTimeout(timer);
  }, [code, selectedNumber, selectedLang]);

  const [showAbout, setShowAbout] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const currentTheme = settings.theme ?? 'dark';
  const fontSize = settings.fontSize ?? 14;

  // Sync data-theme attribute to document root whenever theme setting changes.
  useEffect(() => {
    document.documentElement.dataset.theme = currentTheme;
  }, [currentTheme]);

  const { run, clear, output, status, isRunning, error, time, memory } = useJudge0();
  const { completed, isComplete, markComplete, markIncomplete } = useProgress();

  const challenge = CHALLENGES.find((c) => c.number === selectedNumber);
  const langConfig = LANGUAGES[selectedLang];

  // Editable stdin — pre-filled from the challenge's default stdin.
  // Resets when the user picks a different challenge.
  const [stdin, setStdin] = useState(() => {
    const ch = CHALLENGES.find((c) => c.number === (settings.lastChallenge ?? 1));
    return ch?.stdin ?? '';
  });

  useEffect(() => {
    setStdin(challenge?.stdin ?? '');
  }, [selectedNumber]); // eslint-disable-line react-hooks/exhaustive-deps

  // canRun: language must have canExecute === true AND a configured Judge0 ID.
  // canExecute === 'browser' (Logo) and canExecute === false (Pseudocode) both yield false here.
  const canRun = langConfig?.canExecute === true && Boolean(langConfig?.judge0Id);

  // Human-readable tooltip for the Run button when it is disabled.
  const runBtnTitle = (() => {
    if (!langConfig?.canExecute || langConfig.canExecute === false)
      return 'Execution is not available for this language';
    if (langConfig.canExecute === 'browser')
      return 'Logo runs in the browser — jslogo integration coming in a future update';
    if (!langConfig.judge0Id)
      return 'Language ID not yet configured — check your Judge0 instance for the correct ID';
    return 'Run code (Ctrl+Enter)';
  })();

  const toggleTheme = useCallback(() => {
    setSettings((s) => ({ ...s, theme: (s.theme ?? 'dark') === 'dark' ? 'light' : 'dark' }));
  }, [setSettings]);

  const increaseFontSize = useCallback(() => {
    setSettings((s) => ({ ...s, fontSize: Math.min((s.fontSize ?? 14) + 1, 22) }));
  }, [setSettings]);

  const decreaseFontSize = useCallback(() => {
    setSettings((s) => ({ ...s, fontSize: Math.max((s.fontSize ?? 14) - 1, 11) }));
  }, [setSettings]);

  const handleSelectChallenge = useCallback(
    (num) => {
      setSelectedNumber(num);
      setSettings((s) => ({ ...s, lastChallenge: num }));
      setSidebarOpen(false); // close sidebar on mobile after selection
    },
    [setSettings]
  );

  const handleSelectLang = useCallback(
    (slug) => {
      setSelectedLang(slug);
      setSettings((s) => ({ ...s, lastLanguage: slug }));
    },
    [setSettings]
  );

  const handleRun = useCallback(() => {
    if (!canRun || isRunning) return;
    run({ sourceCode: code, languageId: langConfig.judge0Id, stdin });
  }, [canRun, isRunning, run, code, langConfig, stdin]);

  // Ctrl+Enter / Cmd+Enter keyboard shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleRun();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleRun]);

  const handleHonor = (gotIt) => {
    if (gotIt) markComplete(selectedNumber, selectedLang);
    else markIncomplete(selectedNumber, selectedLang);
  };

  return (
    <>
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="mobile-overlay open"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="app-layout">
        <aside className={`sidebar${sidebarOpen ? ' mobile-open' : ''}`}>
          <div className="sidebar-header">
            <div className="sidebar-title-row">
              <h1 className="app-title">Code Challenge Lab</h1>
              <div className="sidebar-controls">
                <button
                  className="icon-btn"
                  onClick={toggleTheme}
                  title={currentTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                >
                  {currentTheme === 'dark' ? '☀️' : '🌙'}
                </button>
                <button
                  className="icon-btn"
                  onClick={() => setShowAbout(true)}
                  title="About Code Challenge Lab"
                >
                  ℹ️
                </button>
              </div>
            </div>
            <ProgressBar completed={completed} />
          </div>
          <ChallengeNav
            challenges={CHALLENGES}
            selectedNumber={selectedNumber}
            onSelect={handleSelectChallenge}
            completed={completed}
          />
        </aside>

        <main className="main-area">
          <section className="panel challenge-info-panel">
            <ChallengePanel challenge={challenge} />
            <HonorButtons
              challengeNumber={selectedNumber}
              language={selectedLang}
              isComplete={isComplete(selectedNumber, selectedLang)}
              onMark={handleHonor}
            />
          </section>

          <section className="panel editor-panel">
            <div className="editor-toolbar">
              <button
                className="mobile-menu-btn"
                onClick={() => setSidebarOpen((o) => !o)}
                title="Open challenge list"
              >
                ☰
              </button>
              <LanguagePicker selected={selectedLang} onChange={handleSelectLang} />
              <div className="font-controls">
                <button className="icon-btn" onClick={decreaseFontSize} title="Decrease font size">A−</button>
                <span className="font-size-label">{fontSize}px</span>
                <button className="icon-btn" onClick={increaseFontSize} title="Increase font size">A+</button>
              </div>
              <button
                className="run-btn"
                onClick={handleRun}
                disabled={!canRun || isRunning}
                title={runBtnTitle}
              >
                {isRunning ? '⏳ Running…' : '▶ Run'}
              </button>
            </div>
            <div className="editor-output-split">
              <div className="editor-left-col">
                <CodeEditor
                  language={selectedLang}
                  value={code}
                  onChange={setCode}
                  fontSize={fontSize}
                  theme={currentTheme}
                />
                <div className="stdin-panel">
                  <label className="stdin-label">
                    <span>stdin</span>
                    {challenge?.stdin
                      ? <span className="stdin-hint">pre-filled — edit as needed</span>
                      : <span className="stdin-hint">no stdin for this challenge</span>}
                  </label>
                  <textarea
                    className="stdin-textarea"
                    value={stdin}
                    onChange={(e) => setStdin(e.target.value)}
                    placeholder="Type input values your program will read from stdin…"
                    spellCheck={false}
                  />
                </div>
              </div>
              <OutputPanel
                output={output}
                status={status}
                isRunning={isRunning}
                error={error}
                time={time}
                memory={memory}
                onClear={clear}
              />
            </div>
          </section>
        </main>
      </div>

      {/* About modal */}
      {showAbout && (
        <div className="about-overlay" onClick={() => setShowAbout(false)}>
          <div className="about-modal" onClick={(e) => e.stopPropagation()}>
            <button className="about-close" onClick={() => setShowAbout(false)}>✕</button>
            <h2>Code Challenge Lab</h2>
            <p>
              A multi-language code challenge platform. Solve 50 progressive challenges in any
              of 21 languages — BASIC, C, C++, C#, Clojure, COBOL, Fortran, Go, Haskell,
              Java, JavaScript, Lisp, Lua, OCaml, Pascal, Prolog, Python, Ruby, Rust, Scala,
              or TypeScript.
            </p>
            <p>
              Code execution is powered by a self-hosted Judge0 instance. Progress and code are
              stored locally in your browser — no account required.
            </p>
            <p>Built with React + Vite + Monaco Editor.</p>
            <p>Inspired by the book <em>"Python Programming Exercises, Gently Explained"</em> by Al Sweigart.</p>
            <p>© 2026 Chuck Finch — Fragillidae Software</p>
          </div>
        </div>
      )}
    </>
  );
}
