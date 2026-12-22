# AGENTS.md

Instructions and project log for AI coding agents working in **Rootir**.

## Project Overview

- **App:** Self Archive — an interactive, mobile-first UX research prototype for daily emotional reflection backed by psychology concepts.
- **Repository:** https://github.com/09annacho/rootir
- **Live Demo (GitHub Pages):** https://09annacho.github.io/rootir/self_archive_prototype.html
- **Important Note:** Educational reflection tool, **not medical advice**. Keep the disclaimer visible, keep matching transparent/rule-based unless explicitly changing architecture, and keep peer statistics clearly marked as sample placeholder data.

## Repository Structure

```text
Rootir/
├── AGENTS.md                    # Agent guidance & session work log
├── README.md                    # Project overview, live demo link, and usage
├── .gitignore                   # Ignores node_modules, dist, Playwright artifacts, etc.
├── package.json                 # Node scripts (dev, build, preview, test, test:e2e, test:all)
├── package-lock.json            # Locked npm dependency versions
├── vite.config.js               # Static Vite build (base: './') & Vitest config
├── playwright.config.js         # Playwright config (channel: 'chrome', vite preview)
├── index.html                   # App markup (type="module" entry + inline SVG favicon)
├── src/
│   ├── assets/                  # Illustrations & static media (tracked via .gitkeep)
│   ├── data/
│   │   └── articles.js          # Exported ARTICLES_DB pre-loaded knowledge base
│   ├── js/
│   │   ├── app.js               # State, localStorage, UI logic & window handler bindings
│   │   └── matcher.js           # Pure exported matchArticles() & escapeHtml()
│   └── styles/
│       └── styles.css           # "Warm Paper & Ink" design tokens & styles
├── tests/
│   ├── matcher.test.js          # Vitest unit & structure tests
│   └── ui.spec.js               # Playwright E2E UI test (real Google Chrome)
└── self_archive_prototype.html  # Original single-file standalone copy
```

## Architecture & Conventions

- **Node + Vite static app (ES modules):** Primary entry point is [index.html](index.html), paired with [src/styles/styles.css](src/styles/styles.css), [src/data/articles.js](src/data/articles.js), [src/js/matcher.js](src/js/matcher.js), and [src/js/app.js](src/js/app.js). Inline `onclick` handlers stay working because `app.js` binds them onto `window`. `vite.config.js` uses `base: './'` so `dist/` deploys cleanly to GitHub Pages. [src/assets/](src/assets/) holds future illustrations/images. [self_archive_prototype.html](self_archive_prototype.html) is kept as the original single-file copy.
- **Commands:** `npm run dev` (local Vite server), `npm run build` (outputs `dist/`), `npm test` (Vitest), `npm run test:e2e` (Playwright against `vite preview` in Chrome), `npm run test:all` (unit + build + E2E).
- **Visual design:** "Warm Paper & Ink" palette defined via CSS variables in `:root`, using Google Fonts (`Inter` and `Newsreader`), inside a centered `420px` mobile frame on desktop.
- **Screens & UI:**
  - `screen-start`: Entry screen with placeholder illustration slot
  - `screen-checkin`: Freeform daily check-in + 4 sample scenario chips
  - `screen-articles`: Keyword-matched articles, like/save actions, detail popup modal (`article-modal`), clarification drawer
  - `screen-detail`: Psychological reasoning, sample placeholder stats, supporting studies, and highlightable actions
  - `screen-archive`: `Articles` tab (topic filters) and `Memories` tab (saved interactions & highlights)
- **Data & persistence:**
  - Pre-loaded knowledge base: `ARTICLES_DB` (4 topics: Hypervigilance, Digital Stress, Circadian, Overwhelm).
  - State persists in browser `localStorage` under `STORAGE_KEY = 'self_archive_prototype_v1'`.
  - Keep the **Reset demo data** button in the desktop footer working when changing state schema.
- **Maintenance:** Update `README.md` if user-facing features or URLs change, and append completed work to the **Work Log** below.

## Environment Notes

- Machine: Intel Mac (`Intel(R) Core(TM) i9-9980HK`, `x86_64`), macOS 15.3.1.
- **Homebrew is not supported on Intel Macs** (dropped in September 2026); prefer official `.pkg` installers or MacPorts for CLI tools.
- Tools installed: MacPorts `2.12.7` (`/opt/local/bin/port`), Git `2.56.1` (`/opt/local/bin/git`, via MacPorts; Apple Git `2.39.5` remains at `/usr/bin/git`), GitHub CLI `gh` (`/usr/local/bin/gh`), `nvm` `v0.41.0` (`~/.nvm`), Node.js `v26.15.1` LTS (`npm` `v11.21.3`), Python `3.14.2`, Google Chrome.

## Work Log

### 2026-12-21

- **Environment & Git/GitHub setup**
  - Verified Apple Git (`2.39.5`) was already installed at `/usr/bin/git`.
  - Confirmed the machine is an Intel Mac (`x86_64`, macOS 15.3.1), where Homebrew installation is blocked; switched to official installer guidance for `gh`.
  - Installed GitHub CLI (`gh`) at `/usr/local/bin/gh` and configured global Git identity (`09annacho` / `09annacho@gmail.com`) with `gh` as the Git credential helper.
  - Created and connected GitHub remote `origin` (`https://github.com/09annacho/rootir.git`).
- **Initial repository commits & publishing**
  - `64af2a0` — `initial commit`: added `self_archive_prototype.html` (1,565 lines).
  - Enabled/published GitHub Pages live demo at https://09annacho.github.io/rootir/self_archive_prototype.html.
  - Created `README.md` documenting the project overview, live demo link, local run steps, 5-screen flow, `ARTICLES_DB` topics, `localStorage` persistence, and file structure.
  - `a9e8c93` — `Add README with live demo link`: committed and pushed `README.md` to `origin/main`.
- **Antigravity tips covered**
  - Reviewed Antigravity views for code development (Antigravity IDE, official IDE extensions, App Auxiliary Pane panels, and `agy` CLI).
  - Noted how to check and manage context usage (UI indicator / `/context` in CLI, `/compact` in chat).
- **Agent documentation**
  - `0249125` — `Add AGENTS.md with project notes and work log`.
  - Created `AGENTS.md` with project context, architecture conventions, environment notes, and this work log.
- **Split prototype into separate files**
  - Extracted [self_archive_prototype.html](self_archive_prototype.html) into [index.html](index.html) (225 lines), [styles.css](styles.css) (736 lines), and [app.js](app.js) (602 lines) while keeping the original standalone file intact.
  - Verified exact round-trip fidelity, balanced braces, CSS custom properties, inline `onclick` handler resolution, and JavaScriptCore syntax check (`osascript -l JavaScript`).
  - Updated `README.md` and `AGENTS.md` to reflect the new structure.
- **Move JS and CSS into `src/`**
  - Moved `styles.css` to [src/styles.css](src/styles.css) and `app.js` to [src/app.js](src/app.js).
  - Updated asset paths in [index.html](index.html) and structure docs in `README.md` and `AGENTS.md`.
- **Organize `src/` into modular subfolders**
  - Created `src/assets/` (with `.gitkeep`), `src/data/articles.js` (`ARTICLES_DB`), `src/js/app.js` (state, matcher, UI), and `src/styles/styles.css`.
  - Updated [index.html](index.html) to load `src/styles/styles.css`, `src/data/articles.js`, and `src/js/app.js` in order.
  - Verified syntax via JavaScriptCore (`osascript -l JavaScript`), `ARTICLES_DB` load order, `onclick` handlers, and asset path checks.
  - Updated `README.md` and `AGENTS.md`.
- **Add zero-dependency UI test suite**
  - Added [tests/test_static.py](tests/test_static.py) (9 tests checking asset links, load order, screens/disclaimer, `onclick` handlers, `getElementById` targets, CSS custom properties/braces, `ARTICLES_DB` schema, matcher accuracy via JSC, and `escapeHtml()`).
  - Added [tests/test_ui_e2e.py](tests/test_ui_e2e.py) (headless Google Chrome CDP end-to-end test using only Python 3 stdlib, covering the full 5-screen flow, modal, clarification re-matching, highlights, notes, filters/empty state, `localStorage` persistence, demo reset, and zero console/JS errors).
  - Ran and passed: `test_static.py` (9/9 in 0.30s) and `test_ui_e2e.py` (1/1 in 1.89s).
  - Documented test commands in `README.md` and `AGENTS.md`.
- **Migrate to Node + Vite + ES modules + Vitest + Playwright**
  - Installed `nvm` `v0.41.0` and Node.js `v26.15.1` LTS (`npm` `v11.21.3`) with default alias `lts/*`.
  - Added `package.json`, `package-lock.json`, `vite.config.js` (`base: './'` for GitHub Pages), `playwright.config.js` (`channel: 'chrome'` + `vite preview`), and `.gitignore`.
  - Converted `src/data/articles.js` (`export const ARTICLES_DB`), extracted pure helpers into `src/js/matcher.js` (`matchArticles`, `escapeHtml`), updated `src/js/app.js` to import them and expose inline `onclick` handlers on `window`, and updated `index.html` to load `/src/js/app.js` as `type="module"` (plus an inline SVG favicon to eliminate `/favicon.ico` 404 console errors).
  - Replaced `tests/test_static.py` and `tests/test_ui_e2e.py` with [tests/matcher.test.js](tests/matcher.test.js) (Vitest, 9 tests) and [tests/ui.spec.js](tests/ui.spec.js) (Playwright E2E full 5-screen flow).
  - Verified: `npm test` (9/9 in 13ms), `npm run build` (`dist/` built in 128ms with relative `./assets/` paths), and `npm run test:e2e` (1/1 in 5.0s, zero console/page/404 errors).
  - Updated `README.md` and `AGENTS.md`.
  - `148ba91` — committed and pushed the Vite/ES modules/Vitest/Playwright migration to `origin/main`.

### 2026-12-22

- **Session close-out & open follow-ups**
  - Verified repo state is clean on `main` synced with `origin/main` (`148ba91`).
  - Noted follow-ups for future sessions:
    - Live GitHub Pages demo still points at `self_archive_prototype.html`; consider adding a GitHub Actions workflow to build and deploy `dist/` so the Vite app is published automatically.
    - `npm audit` reported 3 dev-only dependency advisories (not bundled into `dist/`); left untouched to avoid breaking changes.
    - Candidate next features: custom illustration in `src/assets/`, expanding `ARTICLES_DB` with visible match reasons, Archive search/edit/delete/export, deeper check-in prompts, and accessibility polish.
- **Set up `carope-prototype/` design sandbox folder**
  - Created `carope-prototype/` inside the workspace with `docs/`, `references/`, and `assets/{forest,objects,paper,books}/` (with `.gitkeep` in empty folders).
  - Saved the 3 design/spec/TODO docs from Downloads into `carope-prototype/docs/` (`01_brand-and-references.md`, `02_specs-and-transitions.md`, `03_action-plan-todo.md`) and checked off the completed Step 1 setup items.
  - Removed `[cite: 1]` artifacts from `carope-prototype/docs/02_specs-and-transitions.md`, deleted the 4 copied source files from `~/Downloads/`, and tracked/committed `carope-prototype/` in Git (`5ad38cd`, pushed to `origin/main`).
- **Upgrade Git via MacPorts**
  - Installed MacPorts `2.12.7` (`MacPorts-2.12.7-15-Sequoia.pkg`, SHA-256 verified) and Git `2.56.1` at `/opt/local/bin/git` to resolve the `gh` credential helper warning for Git `< 2.46`.
  - Confirmed `zsh -l -c 'which -a git; git --version'` resolves to `/opt/local/bin/git` (`2.56.1`) via `~/.zprofile`.
- **Edit user-facing copy (`/no-ai-slop`)**
  - Tightened visible UI text in [index.html](index.html), [src/data/articles.js](src/data/articles.js), and [src/js/app.js](src/js/app.js): removed em dashes, repeated `<strong>What helps most:</strong>` colon reveals, identical 3-paragraph modal endings, robotic `reasoning` openers, empty adverbs, awkward labels (`clear this concept`, `Screen 4` leak, `Bookmark` vs `Save`), and unattributed `Research shows` / `Psychologists note` / `Studies show` phrases (keeping concepts stated plainly until real citations are added).
  - Synced the pre-seeded highlight in `src/js/app.js` with the updated Digital Stress action text.
  - Fixed WCAG AA contrast and tiny-text findings surfaced by the `impeccable` design hook: darkened `--ink-muted` from `#8B877E` to `#6A665E` (≥4.7:1 across paper/card/desk/subtle/highlight surfaces) and raised sub-12px labels in `src/styles/styles.css`, `index.html`, and `src/js/app.js` to `12px` (and the highlight remove `×` button to `14px`).
  - Verified with Vitest (9/9), Vite build, and Playwright E2E in Chrome (1/1).
- **Fix relative asset paths & add GitHub Pages deploy workflow**
  - Updated [index.html](index.html) asset references from `/src/...` to `./src/...` (and tightened the assertion in [tests/matcher.test.js](tests/matcher.test.js)) so paths stay relative to the project root.
  - Added [.github/workflows/deploy.yml](.github/workflows/deploy.yml) to run `npm ci`, `npm test`, `npm run build`, and deploy `dist/` to GitHub Pages on pushes to `main`.
  - Updated [README.md](README.md) with the GitHub Actions deployment note and reminder to use `npm run dev` locally.
