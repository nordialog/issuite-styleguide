# AGENTS.md

Instructions for AI agents (Claude Code, Codex, Copilot, Cursor and others) working in this repository. People: see [README.md](README.md).

This repository is the UI style guide for IS Suite (React + MUI). It contains no application code. There are two kinds of work here.

## 1. Using the guide (building UI elsewhere)

If you were pointed here to build a screen, mockup or component:

**Use the newest version.** If you have web access, fetch the newest combined file at the start of each task: https://raw.githubusercontent.com/nordialog/issuite-styleguide/main/styleguide-all.md. Use it instead of a local or uploaded copy when its version is newer; if the fetch fails, use the local copy. If you have no web access, tell the user which version and date you use (the `Version:` line at the top of `styleguide-all.md`) and suggest they check [CHANGELOG.md](CHANGELOG.md) for a newer one.

1. Read [`styleguide/README.md`](styleguide/README.md) first: principles, contents and rule ID prefixes.
2. Then read [`foundations.md`](styleguide/foundations.md) and [`typography.md`](styleguide/typography.md).
3. Then the component files for what you build (`styleguide/components/*.md`) and the pattern for the page type (`styleguide/patterns/*.md`: list page, detail page, edit in drawer ...).
4. Check [`styleguide/requirements/`](styleguide/requirements/) (accessibility, responsiveness) before you finish.

Values:
- Use the MUI theme in [`theme/theme.ts`](theme/theme.ts) (`makeTheme('light' | 'dark')`, plus `cardSx` and `gridInCardSx`). The numbers are in [`styleguide/tokens.json`](styleguide/tokens.json).
- Never hex colours, px spacing, `fontSize` or `fontWeight` in `sx` or CSS. Use `theme.palette`, `theme.spacing` and typography variants.

Status and rule IDs:
- Every rule has an ID (`BTN-03`) and a status. Follow both `Adopted` and `Proposed` rules. Mention it when a choice rests on a `Proposed` rule.
- When you deviate from a rule, give its ID and the reason.
- Run the "Check before PR" list at the bottom of each component file you used.

**Delivery of a mockup** (unless the project you work in says otherwise): one self-contained `index.html` that opens by double-clicking it, with React, MUI and Emotion from esm.sh or unpkg (no build step, no server). Show it in your live preview too if you have one. If a build is unavoidable, give the exact commands and the URL. Check that the page actually renders before you answer.

A chat tool without file access can use [`styleguide-all.md`](styleguide-all.md) instead: the whole guide and the theme in one file.

## 2. Editing the guide

- **Language:** English. File names are the component name in English, lowercase with hyphens (`date-picker.md`, `tabs.md`).
- **File layout:** a file opens with a `#` title and a one-sentence `Principle:`. Then rules in a table `| ID | Rule | Status |`, right/wrong code examples, and a `## Check before PR` checklist.
- **Rule IDs:** use the file's prefix (table in `styleguide/README.md`) and the next free number. Never renumber or reuse an ID; a removed rule's ID stays unused. A new file gets a new prefix, added to the prefix table and the contents table in `styleguide/README.md`.
- **Status:**
  - `Adopted` only when the rule exists in production or the GUI/UX team has decided it. Say which in the commit message.
  - Everything else is `Proposed`.
  - A rule taken from the UX team's WIP document is `Proposed (source: WIP draft)`, never `Adopted`, until the team decides.
- **Tokens and theme:** a change to colours, spacing or typography goes into `styleguide/tokens.json` and `theme/theme.ts` in the same commit, and the text that refers to it.
- **`styleguide-all.md` is generated.** Never edit it. Run `node scripts/build-all.mjs` before you commit: it rebuilds the file and raises the version (`1.N`, with today's date) when the content changed. The GitHub Action does the same on push to `main` if you forget.
- **Changelog:** for every change that raises the version, add an entry at the top of [CHANGELOG.md](CHANGELOG.md) with the new version, the date and one line per change, naming the rule IDs.
- **Keep it general.** No names of internal prototype tools, projects, customers or people. Write "the GUI/UX team" for decisions.
- **Minimal rules.** One decision per row, checkable with yes or no, with one right/wrong example. No decoration in examples.

## Check before committing

- [ ] English, file name is the component name
- [ ] New rules have the next free ID and a status
- [ ] Nothing from the WIP draft marked `Adopted`
- [ ] `tokens.json` and `theme/theme.ts` agree
- [ ] `styleguide-all.md` not edited by hand; build run, new version in CHANGELOG.md
