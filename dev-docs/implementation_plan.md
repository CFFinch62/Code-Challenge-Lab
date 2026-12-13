# Implementation Plan: Multi-Language Code Challenge Platform

> **Reference document for multi-session development.**
> Update this file as decisions are made or architecture changes.

---

## 1. Project Overview

A browser-based platform where users solve 50 progressive programming challenges
in any of 13 languages. No login, no server-side user data, no automated grading.
All persistence is local to the user's browser via `localStorage`.

### Core Principles

- **Honor system:** Expected output is always visible. Users self-report completion.
- **No login:** Zero user accounts. All data lives in the browser.
- **Any language, any challenge:** Users can solve challenge #42 in COBOL if they want.
- **Persistent across sessions:** Code and progress survive page refreshes and browser restarts.
- **Code execution via Judge0:** Stateless — send code + stdin, get stdout back.

---

## 2. Decisions Log

| Decision | Choice | Reason |
|----------|--------|--------|
| Framework | React + Vite | Fast dev experience; consistent with existing Python web app |
| Code editor | CodeMirror 6 via `@uiw/react-codemirror` | Already used in existing app; good language support |
| Execution backend | Judge0 self-hosted on IONOS VPS | Full language control; no rate limits; BASIC/Forth/Logo/COBOL support |
| VPS host | IONOS | Existing account; add VPS plan |
| Persistence | `localStorage` only | No login required |
| Styling | CSS Modules or Tailwind (TBD) | Decide at scaffold time |
| Icons | `lucide-react` | Already used in existing app |
| Validation | None — honor system only | User requirement |

---

## 3. Target Languages

| Language | Judge0 Language ID | Notes |
|----------|--------------------|-------|
| Ada | 3 | Verify against Judge0 instance |
| Assembly (NASM 64-bit) | 45 | x86-64, Linux ABI |
| BASIC (FreeBasic) | — | Verify; may need custom Judge0 build |
| COBOL (GnuCOBOL) | — | Verify; may need custom Judge0 build |
| Forth (gforth) | — | Verify; may need custom Judge0 build |
| Fortran (gfortran) | 59 | Verify against Judge0 instance |
| Lisp (SBCL) | 90 | Verify against Judge0 instance |
| Logo (UCBLogo) | — | Likely not in standard Judge0; may need workaround |
| Lua | 64 | Verify against Judge0 instance |
| Pascal (FreePascal) | 67 | Verify against Judge0 instance |
| Pseudocode | N/A | Display-only; no execution |
| Python 3 | 71 | Verify against Judge0 instance |
| Scheme (Guile) | 99 | Verify against Judge0 instance |

> ⚠️ **All Judge0 language IDs must be verified against your specific Judge0 instance.**
> IDs differ between Judge0 CE and self-hosted versions. Run `GET /languages` on your
> instance to get the authoritative list.

> ⚠️ **Logo** may require a special approach — UCBLogo is not in standard Judge0.
> Options: (a) omit execution for Logo (display-only, like Pseudocode),
> (b) add a custom language to a self-hosted Judge0 instance,
> (c) use a JS-based Logo interpreter in the browser.

---

## 4. Repository Structure

```
ccl-platform/                    ← new repo root
├── public/
│   └── favicon.ico
├── src/
│   ├── main.jsx
│   ├── App.jsx                  ← root component, routing
│   ├── App.css
│   ├── index.css
│   ├── data/
│   │   └── challenges_data.json ← all 50 challenge specs
│   ├── hooks/
│   │   ├── useLocalStorage.js   ← generic localStorage hook
│   │   ├── useJudge0.js         ← code execution hook
│   │   └── useProgress.js       ← challenge progress management
│   ├── components/
│   │   ├── CodeEditor.jsx       ← CodeMirror 6, accepts language prop
│   │   ├── ChallengePanel.jsx   ← title, description, expected output
│   │   ├── LanguagePicker.jsx   ← dropdown/tabs for 13 languages
│   │   ├── OutputPanel.jsx      ← stdout display, run status
│   │   ├── ProgressBar.jsx      ← per-language completion counts
│   │   ├── ChallengeNav.jsx     ← sidebar list of 50 challenges
│   │   └── HonorButtons.jsx     ← "✓ Got it!" / "✗ Not yet" buttons
│   └── utils/
│       └── languageConfig.js    ← language metadata, Judge0 IDs, CM extensions
├── index.html
├── vite.config.js
├── package.json
├── challenges.md                ← challenge reference (this repo)
└── implementation_plan.md       ← this file
```

---

## 5. Data Schema — `challenges_data.json`

Each challenge entry:

```json
{
  "number": 1,
  "tier": 1,
  "title": "Hello, World!",
  "description": "Write a program that prints exactly one line.",
  "stdin": "",
  "expected_output": "Hello, World!",
  "language_notes": "Every language has its own syntax — DISPLAY in COBOL, PRINT in BASIC, (display ...) in Scheme."
}
```

| Field | Type | Notes |
|-------|------|-------|
| `number` | int | 1–50, unique |
| `tier` | int | 1–5 |
| `title` | string | Short display title |
| `description` | string | Full prompt shown to user (Markdown OK) |
| `stdin` | string | Pre-fed to Judge0; empty string if none |
| `expected_output` | string | Exact text to display; verified correct |
| `language_notes` | string | Optional cross-language commentary |

---

## 6. localStorage Schema

All keys are prefixed with `ccl_` to avoid collisions.

```
ccl_progress         → JSON object (see below)
ccl_code_{n}_{lang}  → string (user's code for challenge n in language lang)
ccl_settings         → JSON object (see below)
```

### `ccl_progress`

```json
{
  "completed": {
    "1": ["python", "lua"],
    "5": ["python"]
  }
}
```

- Key is challenge number as string.
- Value is array of language slugs the user has marked "Got it!" for.

### `ccl_settings`

```json
{
  "theme": "dark",
  "fontSize": 14,
  "lastChallenge": 3,
  "lastLanguage": "python"
}
```

### Code storage

- Key: `ccl_code_{n}_{lang}` e.g. `ccl_code_7_python`, `ccl_code_7_cobol`
- Value: raw string of user's code
- Auto-saved on every keystroke (debounced ~500ms)

---

## 7. Judge0 Integration

### Endpoint

```
POST https://{your-judge0-host}/submissions?base64_encoded=false&wait=true
```

Using `wait=true` means a single request — no polling needed for most short programs.
For longer-running programs, switch to the two-step submit + poll pattern.

### Request Body

```json
{
  "source_code": "<user code string>",
  "language_id": 71,
  "stdin": "<challenge stdin string>",
  "cpu_time_limit": 5,
  "wall_time_limit": 10,
  "memory_limit": 128000
}
```

### Response Fields Used

```json
{
  "stdout": "Hello, World!\n",
  "stderr": null,
  "compile_output": null,
  "status": { "id": 3, "description": "Accepted" },
  "time": "0.042",
  "memory": 1234
}
```

### Status IDs to Handle

| ID | Meaning | Display |
|----|---------|---------|
| 1 | In Queue | "Queued..." |
| 2 | Processing | "Running..." |
| 3 | Accepted | Show stdout |
| 4 | Wrong Answer | Show stdout (honor system — always show) |
| 5 | TLE | "Time limit exceeded" |
| 6 | Compilation Error | Show compile_output |
| 7–12 | Runtime Errors | Show stderr |
| 13 | Internal Error | "Judge0 error" |
| 14 | Exec Format Error | "Exec format error" |

### `useJudge0` Hook Signature

```js
const { run, output, status, isRunning, error } = useJudge0();

// Call:
run({ sourceCode, languageId, stdin });
```

---

## 8. Component Specifications

### `CodeEditor.jsx`

```jsx
<CodeEditor
  language="python"        // slug from languageConfig
  value={code}
  onChange={setCode}
  theme="dark"             // or "light"
  fontSize={14}
/>
```

- Uses `@uiw/react-codemirror`
- `language` prop maps to a CodeMirror extension via `languageConfig.js`
- Falls back to plain text for languages without a CM extension (COBOL, BASIC, etc.)

### `languageConfig.js` — Language Metadata

```js
export const LANGUAGES = {
  python: {
    label: "Python 3",
    judge0Id: 71,
    cmExtension: () => import("@codemirror/lang-python").then(m => m.python()),
    slug: "python",
    canExecute: true,
    defaultCode: "# Write your solution here\n",
  },
  cobol: {
    label: "COBOL",
    judge0Id: null,          // verify against your Judge0 instance
    cmExtension: null,       // no CM extension — plain text
    slug: "cobol",
    canExecute: true,
    defaultCode: "       IDENTIFICATION DIVISION.\n",
  },
  pseudocode: {
    label: "Pseudocode",
    judge0Id: null,
    cmExtension: null,
    slug: "pseudocode",
    canExecute: false,       // display-only; Run button disabled
    defaultCode: "// Write your pseudocode here\n",
  },
  // ... all 13 languages
};
```

### `ChallengePanel.jsx`

- Displays: challenge number, tier badge, title, description, expected output (always visible)
- Expected output shown in a fixed-width pre block
- Language notes shown below as a subtle callout

### `HonorButtons.jsx`

- Two buttons: **✓ Got it!** (green) and **✗ Not yet** (red/gray)
- Clicking "Got it!" adds `{challengeNumber: [lang]}` to `ccl_progress`
- State persists in localStorage; button shows current status on load
- Can toggle — re-clicking "Not yet" removes the completion

### `ProgressBar.jsx`

- Shows "X / 50 challenges completed" globally
- Optional: per-language breakdown ("Python: 12 | Lua: 3 | ...")
- Reads from `ccl_progress`

---

## 9. Development Phases

### Phase 1 — Scaffold & Static Shell ✅ COMPLETE (2026-03-02)

- [x] Create new repo (`ccl-platform` or chosen name)
- [x] `npm create vite@latest` → React template
- [x] Install core dependencies (see Section 10)
- [x] Create folder structure (`src/data`, `src/hooks`, `src/components`, `src/utils`)
- [x] Build static layout: sidebar nav + main panel (no functionality)
- [x] Implement `useLocalStorage` hook (+ `useLocalStorageString`)
- [x] Stub files created: `useJudge0.js`, `useProgress.js`, all components
- [x] Full `languageConfig.js` with all 13 languages, Judge0 IDs, CM extensions
- [x] `.env.example` added; `.env` gitignored

### Phase 2 — Challenge Data & Navigation ✅

- [x] Create `challenges_data.json` with all 50 challenges (all tiers, expected outputs, stdin, language notes)
- [x] Build `ChallengeNav` — sidebar list, tier grouping, click to navigate
- [x] Build `ChallengePanel` — display title, description, expected output
- [x] Wire up challenge selection to local state (`selectedNumber` / `selectedLang`)
- [x] Fix code persistence: `useState` + two `useEffect` hooks (re-read on key change; debounced 500 ms auto-save)

### Phase 3 — Code Editor ✅

- [x] Build `CodeEditor` with `@uiw/react-codemirror`
- [x] Create `languageConfig.js` with all 13 languages
- [x] Build `LanguagePicker` dropdown
- [x] Wire editor language switching
- [x] Implement auto-save to `ccl_code_{n}_{lang}` on keystrokes (debounced 500 ms)
- [x] Restore saved code when switching challenges or languages

### Phase 4 — Judge0 Execution ✅

- [ ] Set up Judge0 (self-hosted Docker) — VPS setup done separately; see Section 11
- [ ] Verify all language IDs against your Judge0 instance — do after VPS is live
- [x] Build `useJudge0` hook — POST with `wait=true`, auth header, all 14 status codes, time/memory, graceful fallback when URL or ID is unconfigured
- [x] Build `OutputPanel` — colour-coded status bar (Accepted/Error/TLE), compile & runtime error blocks, execution time + memory stats, pulsing running indicator
- [x] Wire Run button → Judge0 → OutputPanel (including `time` and `memory` passthrough)
- [x] Handle all Judge0 status codes gracefully (IDs 1–14)
- [x] Disable Run button for `canExecute: false` (Pseudocode) and `canExecute: 'browser'` (Logo) and `judge0Id: null` (BASIC/COBOL/Forth)
- [x] `canRun` requires both `canExecute === true` AND `judge0Id` to be set
- [x] Ctrl+Enter / Cmd+Enter keyboard shortcut fires Run

### Phase 5 — Progress & Honor System ✅

- [x] Build `HonorButtons` ("Got it!" / "Not yet") — UI shell was already complete from Phase 1; stub comment removed
- [x] Implement `useProgress` hook — reads/writes `ccl_progress` in localStorage; `markComplete`, `markIncomplete`, `isComplete`, `totalCount`; uses `useCallback` for stable references
- [x] Build `ProgressBar` — counts challenges with ≥1 language solved; fill bar + "X / 50 completed" label; stub comment removed
- [x] Show completion badges on `ChallengeNav` — green `✓` badge per solved challenge; `✓N` when solved in N languages; tooltip lists language slugs; `completed` prop passed from App.jsx

### Phase 6 — Polish ✅

- [x] Theme toggle (dark/light) — ☀️/🌙 icon button in sidebar header; `data-theme` applied to `document.documentElement`; saved to `ccl_settings.theme`
- [x] Font size control — A−/A+ buttons in editor toolbar; range 11–22 px; saved to `ccl_settings.fontSize`; passed as prop to `CodeEditor`
- [x] Keyboard shortcuts — Ctrl+Enter / Cmd+Enter fires Run (implemented in Phase 4)
- [x] Mobile-responsive layout — hamburger button shows sidebar as fixed overlay; `.mobile-overlay` dismisses it; `@media (max-width: 767px)` rules in `App.css`
- [x] About modal — ℹ️ icon button opens overlay modal describing the platform
- [x] Error boundary — `ErrorBoundary.jsx` class component wraps `<App>` in `main.jsx`; renders fallback UI with "Try again" button
- [x] CodeEditor light/dark — `vscodeLight` / `vscodeDark` from `@uiw/codemirror-theme-vscode` switched via `theme` prop
- [x] CSS variables — `--bg-code` added to `:root`; full `[data-theme="light"]` override block in `index.css`; hardcoded `#12121f` values replaced with `var(--bg-code)` in `App.css`

---

## 10. Dependencies

Install with `npm install`:

```
@uiw/react-codemirror
@uiw/codemirror-theme-vscode
@codemirror/lang-python
@codemirror/lang-javascript     ← for Lua (closest available)
lucide-react
```

CodeMirror language extensions for other languages (install as needed):
- `@codemirror/lang-cpp`        ← fallback for Assembly-like syntax
- No CM extension for COBOL, BASIC, Forth, Fortran, Lisp, Logo, Pascal, Scheme, Ada
  → fall back to plain text editor for those (still fully functional)

---

## 11. Judge0 — Self-Hosted on IONOS VPS

**Decision: Self-host Judge0 on an IONOS VPS.**
This gives full language control (BASIC, Forth, Logo, COBOL), no rate limits,
and a stable URL owned by you.

### 11.1 IONOS VPS Recommendation

Judge0 needs Docker, workers, Redis, and Postgres. Minimum recommended spec:

| Resource | Minimum          | Recommended      |
|----------|------------------|------------------|
| CPU      | 2 vCores         | 4 vCores         |
| RAM      | 4 GB             | 8 GB             |
| Storage  | 40 GB SSD        | 80 GB SSD        |
| OS       | Ubuntu 22.04 LTS | Ubuntu 22.04 LTS |

In IONOS: **VPS Linux** plans. The **VPS M** tier (4 vCores / 8 GB RAM) is a solid choice.
Judge0 workers run sandboxed code in isolated processes — they are CPU/RAM intensive under load.
For a teaching platform with light concurrent use, VPS S (2 vCores / 4 GB) likely suffices.

### 11.2 VPS Initial Setup

```bash
# On the IONOS VPS as root or sudo user:

# 1. Update system
apt update && apt upgrade -y

# 2. Install Docker
curl -fsSL https://get.docker.com | sh
usermod -aG docker $USER

# 3. Install Docker Compose
apt install docker-compose-plugin -y

# 4. (Optional but recommended) Install nginx for reverse proxy
apt install nginx -y

# 5. (Optional) Install Certbot for HTTPS
apt install certbot python3-certbot-nginx -y
```

### 11.3 Judge0 Installation

```bash
# On the VPS:

# 1. Download the latest Judge0 release
wget https://github.com/judge0/judge0/releases/latest/download/judge0-latest.zip
unzip judge0-latest.zip
cd judge0-latest

# 2. Configure
cp judge0.conf.example judge0.conf
# Edit judge0.conf — at minimum set:
#   REDIS_PASSWORD=<strong-password>
#   POSTGRES_PASSWORD=<strong-password>
#   JUDGE0_AUTHN_HEADER=X-Auth-Token   (optional auth)
#   JUDGE0_AUTHN_TOKEN=<secret-token>  (optional auth)

# 3. Start services
docker-compose up -d db redis
sleep 10
docker-compose up -d
docker-compose up -d --scale workers=2   # scale workers as needed
```

### 11.4 Adding Missing Languages (BASIC, Forth, Logo, COBOL)

Judge0 CE includes languages via Docker images. Languages not in the standard image
require adding them to the Judge0 database and ensuring the compiler/interpreter is
available in the worker container.

**Practical approach:**

1. After Judge0 is running, check which languages are available:
   ```bash
   curl http://localhost:2358/languages | python3 -m json.tool | grep -i "name"
   ```

2. For each missing language, check the Judge0 Extra Judges project:
   https://github.com/judge0/judge0/tree/master/db/languages

3. If BASIC/Forth/Logo/COBOL are absent, the **fallback strategy** for each:

   | Language | Fallback |
   |----------|----------|
   | COBOL (GnuCOBOL) | Install `gnucobol` in worker image; add DB entry |
   | Forth (gforth) | Install `gforth` in worker image; add DB entry |
   | BASIC (FreeBasic) | Install `freebasic` in worker image; add DB entry |
   | Logo (UCBLogo) | Use browser-based `jslogo` interpreter instead |

   Logo is the hardest — UCBLogo is interactive and graphical by nature.
   **Recommended:** Use `jslogo` (JavaScript Logo) in the browser for Logo challenges,
   with no Judge0 involvement. Set `canExecute: "browser"` in `languageConfig.js`.

### 11.5 Nginx Reverse Proxy (HTTPS)

```nginx
# /etc/nginx/sites-available/judge0
server {
    listen 80;
    server_name judge0.yourdomain.com;

    location / {
        proxy_pass http://localhost:2358;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

```bash
ln -s /etc/nginx/sites-available/judge0 /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx

# Add HTTPS with Certbot:
certbot --nginx -d judge0.yourdomain.com
```

### 11.6 IONOS Domain / DNS

- Point a subdomain (e.g., `judge0.yourdomain.com`) at your VPS IP in IONOS DNS panel.
- Or use the VPS IP directly during development (HTTP only, then add domain later).

### 11.7 Environment Variables (`.env` in the React app)

```
VITE_JUDGE0_BASE_URL=https://judge0.yourdomain.com
VITE_JUDGE0_TOKEN=your-optional-auth-token
```

Use `import.meta.env.VITE_JUDGE0_BASE_URL` in `useJudge0.js`.
Never commit `.env` to the repo — add it to `.gitignore`.

### 11.8 Deployment of the React App

The React/Vite app is a static build — it can be served from the same VPS:

```bash
# On VPS, after building the React app:
npm run build
# Copy dist/ to nginx web root, or serve via a second nginx server block
```

Or deploy the React app separately to Netlify/Vercel (free tier) while Judge0 runs on IONOS.
The two are completely decoupled — the React app just makes HTTP requests to the Judge0 URL.

---

## 12. Open Questions

1. **Logo execution:** ✅ *Preferred resolution:* Use `jslogo` (browser-based JavaScript Logo
   interpreter) so the Run button works without Judge0 involvement.
   Set `canExecute: "browser"` in `languageConfig.js` and handle it as a special case.
   UCBLogo's interactive/graphical nature makes it a poor fit for a sandboxed text-output model anyway.
   *Decide before Phase 4.*

2. **BASIC execution:** After Judge0 is running, check if FreeBasic is available in your
   instance (`GET /languages`). If not, install `freebasic` in the worker Docker image.
   Alternatively consider QB64 — it compiles to native and may be easier to add.
   *Decide during Phase 4 VPS setup.*

3. **Forth execution:** After Judge0 is running, check for `gforth`.
   High value to support — Challenge 44 (RPN Calculator) is Forth's home turf.
   `gforth` is widely packaged and easy to install in the worker image if absent.
   *Decide during Phase 4 VPS setup.*

4. **COBOL execution:** GnuCOBOL (`gnucobol`) is packaged for Ubuntu and should be
   installable in the worker image. Check Judge0 instance first.
   *Decide during Phase 4 VPS setup.*

5. **Repo name:** Not yet decided. Options: `ccl-platform`, `polyglot-challenges`,
   `code-babel`, `lang-dojo`, etc.

6. **Judge0 hosting:** ✅ *Resolved — IONOS VPS, self-hosted.*
   See Section 11 for full setup details.

7. **Deployment of React app:** Option A — serve static build from the same IONOS VPS via
   nginx (simplest, one server). Option B — deploy to Netlify or Vercel free tier (zero ops,
   easy HTTPS). Both work fine since the app is fully static.
   *Low priority — decide in Phase 6.*

8. **VPS size:** Start with IONOS VPS S (2 vCores / 4 GB) and upgrade to VPS M if
   needed. For light classroom use, S should be sufficient.

---

## 13. Key Reference Links

- Judge0 API docs: https://docs.judge0.com
- Judge0 GitHub: https://github.com/judge0/judge0
- Judge0 latest releases: https://github.com/judge0/judge0/releases
- CodeMirror 6 docs: https://codemirror.net/docs/
- `@uiw/react-codemirror`: https://github.com/uiwjs/react-codemirror
- jslogo (browser Logo interpreter): https://github.com/inexorabletash/jslogo
- FreeBasic: https://www.freebasic.net
- gforth: https://www.gnu.org/software/gforth/
- GnuCOBOL: https://gnucobol.sourceforge.io
- IONOS VPS plans: https://www.ionos.com/servers/vps
- Challenge specs: `challenges.md` (same repo)
- Verified expected outputs: see bottom of `challenges.md`

---

*Last updated: 2026-03-02. Update this document as the project evolves.*

