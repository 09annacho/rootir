# Rootir — Self Archive

An interactive, mobile-first UX research prototype for **Self Archive**: a quiet daily reflection tool that helps users put words to how their day felt and connects check-ins to psychology-backed concepts.

> **Live Demo:** [https://09annacho.github.io/rootir/self_archive_prototype.html](https://09annacho.github.io/rootir/self_archive_prototype.html)

> **Disclaimer:** This is an educational reflection prototype, not medical advice. Matching is deterministic and rule-based, peer statistics shown in the UI are sample placeholder data, and all entries stay locally in your browser.

## Getting Started

No build step, packages, or backend are required.

1. Open [self_archive_prototype.html](self_archive_prototype.html) directly in any modern web browser.
2. *(Optional)* Serve it locally if you prefer:
   ```bash
   python3 -m http.server 8000
   ```
   Then visit `http://localhost:8000/self_archive_prototype.html`.

On desktop screens, the app renders inside a centered mobile frame (`420px` wide) with a **Reset demo data** button in the footer to clear saved browser state and restore the initial sample entries.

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

- **Frontend:** Single standalone HTML file (`HTML`, `CSS`, vanilla `JavaScript`)
- **Typography:** Google Fonts (`Inter` and `Newsreader`)
- **Persistence:** Browser `localStorage` under the key `self_archive_prototype_v1` (pre-seeded with sample archive items on first load)

## Project Structure

```text
Rootir/
├── README.md
└── self_archive_prototype.html
```
