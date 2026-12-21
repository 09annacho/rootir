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
└── self_archive_prototype.html  # Complete standalone prototype (HTML/CSS/JS)
```

## Architecture & Conventions

- **Zero-build standalone app:** Everything lives in [self_archive_prototype.html](self_archive_prototype.html) (no bundler, npm packages, or backend). Test by opening the file in a browser or serving with `python3 -m http.server 8000`.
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
- Tools installed: Apple Git `2.39.5` (`/usr/bin/git`), GitHub CLI `gh` (`/usr/local/bin/gh`).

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
  - Created `AGENTS.md` with project context, architecture conventions, environment notes, and this work log.
