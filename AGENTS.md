# Repository Guidelines

## Project Structure & Module Organization
This repository is a local-first ESL interactive lesson app.

- Root app files: `index.html`, `app.css`, `app.js`
- Media assets: `audio/` (listening files), `images/` (visual assets)
- Workflow and source references: `TOOLS/` (pipeline docs, processed lesson files, and build helper script)

Keep runtime files in the project root and lesson/planning artifacts under `TOOLS/`.

## Build, Test, and Development Commands
- `python3 TOOLS/_build_unit3_review_food_shopping.py` regenerates `index.html`, `app.css`, and `app.js` from the assembler sections.
- `node --check app.js` validates JavaScript syntax.
- `python3 -m http.server 8000` runs a local static server for browser testing.

Open `http://127.0.0.1:8000` and verify all tabs, audio controls, and scoring flows.

## Coding Style & Naming Conventions
- Use HTML/CSS/Vanilla JS only (no framework, no CDN dependencies).
- Use 2-space indentation in HTML, CSS, and JS.
- Keep design tokens in `:root` with `--esl-*` naming.
- Preserve global state classes: `.state-correct`, `.state-incorrect`, `.state-partial`, `.selected`.
- In JS, use `const`/`let` only, descriptive function names, and `addEventListener` (no inline handlers).
- Keep accessibility basics: associated labels, `aria-label` where needed, semantic layout tags.

## Testing Guidelines
There is no automated test framework configured. Use:

- Syntax check: `node --check app.js`
- Manual QA in browser (desktop + mobile widths)
- Functional checks: `Check`, `Reset`, `Next`, score updates, audio play/pause, and final summary state

For regressions, test each activity tab independently and then the full lesson flow end-to-end.

## Commit & Pull Request Guidelines
Git history is not available in this directory, so use a clear convention:

- Commit messages in imperative form (e.g., `Fix scramble validation spacing`)
- One logical change per commit
- PR descriptions should include: what changed, why, files touched, and manual test evidence (screenshots for UI changes)

## Security & Configuration Notes
- Keep asset paths relative (e.g., `audio/audio_1.mp3`).
- Do not add external analytics, remote scripts, or remote font/CDN dependencies.
- Ensure offline behavior remains intact.
