import { LANGUAGE_LIST } from '../utils/languageConfig';

export default function LanguagePicker({ selected, onChange }) {
  return (
    <div className="language-picker">
      <label htmlFor="lang-select">Language:</label>
      <select
        id="lang-select"
        value={selected}
        onChange={(e) => onChange(e.target.value)}
      >
        {LANGUAGE_LIST.map((lang) => (
          <option key={lang.slug} value={lang.slug}>
            {lang.label}
          </option>
        ))}
      </select>
    </div>
  );
}

