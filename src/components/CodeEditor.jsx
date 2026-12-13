import Editor from '@monaco-editor/react';
import { LANGUAGES } from '../utils/languageConfig';

export default function CodeEditor({ language, value, onChange, fontSize = 14, theme = 'dark' }) {
  const langConfig = LANGUAGES[language];
  const monacoLanguage = langConfig?.monacoLanguage ?? 'plaintext';
  const monacoTheme = theme === 'light' ? 'vs' : 'vs-dark';

  return (
    <div className="code-editor-wrapper">
      <Editor
        height="100%"
        language={monacoLanguage}
        value={value}
        theme={monacoTheme}
        onChange={onChange}
        options={{
          fontSize,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          automaticLayout: true,
          wordWrap: 'on',
        }}
      />
    </div>
  );
}

