# Repository Guidelines

## Project Structure & Module Organization
This repository is currently content-first and minimal. The main source file is [Unit_3_Review_Food_Shopping.md](/mnt/d/projects/Unit_3_Review_Food_Shopping/Unit_3_Review_Food_Shopping.md), which contains the full Unit 3 ESL lesson, answer key, and exam-prep material. Keep new files grouped by purpose:

- `*.md` for lesson content and teacher notes
- `assets/` for images, audio, or printable support files
- `tests/` for any future validation scripts

If you add an interactive version later, keep HTML, CSS, and JS in clearly named sibling files such as `index.html`, `styles.css`, and `app.js`.

## Build, Test, and Development Commands
There is no build pipeline configured yet. Use lightweight local checks:

- `python3 -m http.server 8000` to preview static files in a browser
- `rg "TODO|FIXME" .` to find unfinished content or logic
- `markdownlint AGENTS.md Unit_3_Review_Food_Shopping.md` if `markdownlint` is installed

Prefer simple, local-first tooling. Do not introduce a framework unless the repository scope changes.

## Coding Style & Naming Conventions
Use Markdown with short sections, clear headings, and consistent numbering. For future web assets:

- Use 2-space indentation in HTML, CSS, and JavaScript
- Prefer descriptive file names such as `unit3-review.html` or `shopping-quiz.js`
- Keep CSS custom properties prefixed with `--esl-`
- Use lowercase, hyphenated file names

Write for classroom use: concise instructions, predictable labels, and readable feedback.

## Testing Guidelines
Manual verification is the current standard. Before submitting changes:

- Check that exercise numbering matches the answer key
- Confirm prompts, model answers, and multiple-choice keys are consistent
- If static pages are added, test the full flow on desktop and mobile widths

Store any future automated checks in `tests/` and name them after the feature they validate.

## Commit & Pull Request Guidelines
No Git history is available in this directory, so use a simple convention: short imperative commits with a clear scope, such as `Add Unit 3 contributor guide` or `Fix answer key punctuation`.

Pull requests should include:

- A brief summary of what changed
- Any pedagogical impact
- Screenshots for visual or layout updates
- Notes on manual testing performed

## Agent-Specific Notes
Keep solutions simple, stable, and fast to use in live ESL lessons. Preserve alignment between lesson content, answer keys, validation logic, and learner feedback.
