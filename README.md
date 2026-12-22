# Rootir — Self Archive

An interactive, mobile-first UX research prototype for **Self Archive**: a quiet daily reflection tool that helps users put words to how their day felt and connects check-ins to psychology-backed concepts.

> **Live Demo:** [https://09annacho.github.io/rootir/](https://09annacho.github.io/rootir/) *(deployed from `dist/` via `.github/workflows/deploy.yml` once GitHub Pages source is set to **GitHub Actions**)* · Standalone snapshot: [self_archive_prototype.html](self_archive_prototype.html)

> **Disclaimer:** This is an educational reflection prototype, not medical advice. Matching is deterministic and rule-based, peer statistics shown in the UI are sample placeholder data, and all entries stay locally in your browser.

## Getting Started

Requires Node.js (`v26.15.1` LTS installed via `nvm`).

```bash
npm install
npm run dev      # Start Vite dev server with hot reload
npm run build    # Build static site into dist/ (GitHub Pages-ready)
npm run preview  # Preview the production dist/ build locally
```

Run `npm run dev` to preview the modular app locally (double-clicking `index.html` directly over `file://` will not run ES modules). You can still open the original single-file copy [self_archive_prototype.html](self_archive_prototype.html) directly in a browser if you want a zero-tooling snapshot.

On desktop screens, the app renders inside a centered mobile frame (`420px` wide) with a **Reset demo data** button in the footer to clear saved browser state and restore the initial sample entries.

## Running Tests

```bash
npm test         # Run Vitest unit & structure tests (tests/matcher.test.js)
npm run test:e2e # Run Playwright E2E UI test in Google Chrome (tests/ui.spec.js)
npm run test:all # Run unit tests, production build, and E2E test together
```

## Features & Screen Flow

1. **Start Screen (`screen-start`)** — Entry point with access to the daily check-in and saved archive, plus a placeholder illustration slot ready for a custom hand-drawn asset.
2. **Daily Check-in (`screen-checkin`)** — Freeform journal prompt (`"So, how was your day?"`) and four sample scenario chips to quickly test the flow.
3. **Matched Reading (`screen-articles`)** — Displays psychology articles matched via transparent keyword rules. Users can preview full article summaries in a modal, mark articles as relatable, save them to the archive, or open the clarification drawer to add context and re-match.
4. **Psychological Reasoning (`screen-detail`)** — Presents the matched concept name, explanation, sample placeholder stat, supporting studies, and highlightable actions & mindset shifts, with an option to save the interaction to the journal.
5. **Your Self Archive (`screen-archive`)** — Organized into two tabs:
   - **Articles**: Saved articles with topic filters.
   - **Memories**: Saved check-in interactions and highlighted takeaways.

## Pre-loaded Topics

The rule-based knowledge base (`ARTICLES_DB`) currently includes four core topics:

- **Hypervigilance** — *Cognitive Hypervigilance*: Why your inner critic feels stuck on high alert
- **Digital Stress** — *Digital Stress*: The 4 PM scroll trap and post-school numbness
- **Circadian** — *Circadian Disruption*: When late nights turn small worries heavy
- **Overwhelm** — *Overwhelm & Task Paralysis*: Why starting "simple" work can feel impossible

## Tech Stack & Data Storage

- **Frontend:** Static `HTML`, `CSS`, and vanilla `JavaScript` (ES modules) built with **Vite** (`base: './'` for GitHub Pages), organized into [index.html](index.html), [src/styles/styles.css](src/styles/styles.css), [src/data/articles.js](src/data/articles.js), [src/js/matcher.js](src/js/matcher.js), and [src/js/app.js](src/js/app.js) (original single-file copy kept at [self_archive_prototype.html](self_archive_prototype.html))
- **Testing:** **Vitest** (unit & structure tests) + **Playwright** (E2E UI test using system Google Chrome)
- **Typography:** Google Fonts (`Inter` and `Newsreader`)
- **Persistence:** Browser `localStorage` under the key `self_archive_prototype_v1` (pre-seeded with sample archive items on first load)

## Project Structure

```text
Rootir/
├── index.html                   # App markup (loads Vite ES module entry)
├── package.json                 # npm scripts (dev, build, preview, test, test:e2e)
├── vite.config.js               # Static build (base: './') & Vitest config
├── playwright.config.js         # E2E config using system Google Chrome
├── src/
│   ├── assets/                  # Illustrations & static media (placeholder ready)
│   ├── data/
│   │   └── articles.js          # Exported ARTICLES_DB knowledge base
│   ├── js/
│   │   ├── app.js               # ES module entry, state & UI logic
│   │   └── matcher.js           # Exported matchArticles() & escapeHtml()
│   └── styles/
│       └── styles.css           # "Warm Paper & Ink" design tokens & styles
├── tests/
│   ├── matcher.test.js          # Vitest unit & project structure tests
│   └── ui.spec.js               # Playwright E2E UI click-through test
├── self_archive_prototype.html  # Original single-file standalone copy
├── README.md
└── AGENTS.md
```
