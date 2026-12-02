# IS Suite style guide

The UI style guide for IS Suite (CGI Utility), written so that both people and AI tools can follow it. Use it when you make mockups or prototypes in ChatGPT, Claude, Copilot, Lovable, v0 or similar, so that what you make looks like the real product and can be reused by the developers.

Maintained by the GUI/UX team. Status: draft, 2026-12-02.

## Quick start (5 minutes)

1. Download [`styleguide-all.md`](styleguide-all.md): the whole guide and the MUI theme in one file.
2. Copy the text in [`AI-INSTRUCTIONS.md`](AI-INSTRUCTIONS.md) into your AI tool's custom instructions or project.
3. Upload `styleguide-all.md` to the same project, and ask for your screen as usual.

[`AI-INSTRUCTIONS.md`](AI-INSTRUCTIONS.md) also says where this goes in each tool. The file has a version number and date at the top; when [CHANGELOG.md](CHANGELOG.md) shows a newer version, download it again and replace the old one.

## What is in the repository

| Path | What |
|---|---|
| [`styleguide/`](styleguide/README.md) | The guide itself: principles, rules with IDs and status, right/wrong code examples. Start with its README. |
| [`styleguide/tokens.json`](styleguide/tokens.json) | Colours (light/dark), spacing, radius, typography, breakpoints |
| [`theme/theme.ts`](theme/theme.ts) | Ready MUI theme (`makeTheme('light' \| 'dark')`), the same as the production theme in is-suite-ui |
| [`styleguide-all.md`](styleguide-all.md) | Everything above in one file for uploading to AI tools. Generated, do not edit. |
| [`AI-INSTRUCTIONS.md`](AI-INSTRUCTIONS.md) | Ready instruction text to paste into AI tools |
| [`CHANGELOG.md`](CHANGELOG.md) | Version of `styleguide-all.md` and what changed |
| [`examples/test-prompt.md`](examples/test-prompt.md) | Test prompt for trying the guide in an AI tool, with a checklist for the result |
| [`AGENTS.md`](AGENTS.md) | For AI agents working in this repository: how to use and how to edit the guide |

## Using the theme in a React project

```bash
npm i @mui/material @emotion/react @emotion/styled @fontsource/roboto
```

```tsx
import { ThemeProvider, CssBaseline } from '@mui/material';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import { makeTheme } from './theme';

<ThemeProvider theme={makeTheme('light')}>
  <CssBaseline />
  <App />
</ThemeProvider>
```

Copy `theme/theme.ts` into your project. It is written for MUI 9 and MUI X DataGrid 9; remove the DataGrid lines if you do not use DataGrid.

## Rules and status

Every rule has an ID (`BTN-03`) and a status:

- **Adopted:** exists in production, or has been decided by the GUI/UX team.
- **Proposed:** not decided yet. Follow it anyway in mockups, and mention it if it matters.

Use the IDs in reviews, in Jira and when an AI explains a choice.

## Changing the guide

- Change the files under `styleguide/` (and `theme/theme.ts` together with `tokens.json`). Never edit `styleguide-all.md`; a GitHub Action rebuilds it on every push to `main`. Locally: `node scripts/build-all.mjs`.
- A new rule gets the next ID in its file, status `Proposed` and one right/wrong example. The UX team sets `Adopted`.
- The guide is in English. File names are the component name in English (`date-picker.md`).
