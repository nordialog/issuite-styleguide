# Style guide for IS Suite (draft)

Status: **draft, 2026-12-02**. Based on the production theme in is-suite-ui (`master-ui-v3/src/themes`), decisions made by the GUI/UX team and the UX team's WIP document. Written for both people and AI agents.

## Why it looks like this

An AI cannot follow "use buttons consistently". It can follow "Cancel is a `<Button>` with no `variant`, placed left of the primary button in a right-aligned button row". So:

1. **Every rule is a decision that can be checked with yes or no.** Each file opens with a one-sentence principle. The rest is rules.
2. **Every rule has an ID** (`BTN-03`). Use the ID in code review, in Jira and when an AI explains a choice.
3. **Right and wrong as code.** One pair of examples is worth more than a paragraph of prose.
4. **Tokens live in code**, not in the text. The text points to `theme.*`; the values are in [`tokens.json`](tokens.json) and the MUI theme.
5. **Status per rule.** There is no holistic style today, so the guide says what is what:
   - `Adopted`: exists in the production theme/code, or has been decided by the GUI/UX team.
   - `Proposed`: everything else, until the UX team decides. Rules taken from the team's WIP document are also proposals, marked `Proposed (source: WIP draft)`, because the WIP document is not finished.

## Contents

| Layer | File | What |
|---|---|---|
| 1. Tokens | [`tokens.json`](tokens.json) | Colours (light/dark), spacing roles, radius, typography, breakpoints, widths |
| | [`foundations.md`](foundations.md) | Where styling lives (theme, not `sx`), and how tokens are used: colour, spacing, icons, empty values |
| | [`typography.md`](typography.md) | Scale, roles and rules for MUI typography variants |
| 2. Components | [`components/buttons.md`](components/buttons.md) | Buttons and button labels |
| | [`components/selection-controls.md`](components/selection-controls.md) | Switch, radio, checkbox, select, autocomplete, toggle buttons |
| | [`components/form-fields.md`](components/form-fields.md) | Text fields, validation, read-only fields |
| | [`components/date-picker.md`](components/date-picker.md) | Date and date-time fields: icon, format, size |
| | [`components/charts.md`](components/charts.md) | Chart series colours (IS Suite palette) |
| | [`components/side-panel.md`](components/side-panel.md) | Side panel with icon bar (activity bar) next to a work area |
| | [`components/data-grid.md`](components/data-grid.md) | Tables with MUI X DataGrid |
| | [`components/card.md`](components/card.md) | Cards (MainCard): title, padding, header actions |
| | [`components/dialog-drawer.md`](components/dialog-drawer.md) | Dialog and drawer |
| | [`components/alert-snackbar.md`](components/alert-snackbar.md) | Alert or snackbar, variants and placement |
| | [`components/menus.md`](components/menus.md) | ⋮ menus: content, order, destructive items |
| | [`components/accordion.md`](components/accordion.md) | Accordion: when to use, theme defaults, summary text |
| | [`components/chip.md`](components/chip.md) | Chips: status, removable values, counts; status colours |
| | [`components/tabs.md`](components/tabs.md) | Tabs: divider line, when to use, horizontal or vertical, URL |
| | [`components/splitter.md`](components/splitter.md) | Resizable panels: handle look, keyboard, accessibility |
| | [`components/keyboard-shortcuts.md`](components/keyboard-shortcuts.md) | Global shortcuts: Shift+F fullscreen, Shift+M map |
| | [`components/breadcrumbs.md`](components/breadcrumbs.md) | Breadcrumbs and menu depth |
| | [`components/top-menu.md`](components/top-menu.md) | Icons on the right of the top menu |
| | [`components/states.md`](components/states.md) | Empty, loading, error, no access |
| | [`components/comments.md`](components/comments.md) | Comment field, thread and rich text editor |
| | [`components/file-upload.md`](components/file-upload.md) | Drop zone, attach file, file rows and errors |
| 3. Patterns | [`patterns/list-page.md`](patterns/list-page.md) | List page |
| | [`patterns/detail-page.md`](patterns/detail-page.md) | Detail page |
| | [`patterns/edit-in-drawer.md`](patterns/edit-in-drawer.md) | View and edit in a drawer |
| | [`patterns/remove-with-undo.md`](patterns/remove-with-undo.md) | Remove with Undo instead of a confirmation |
| | [`patterns/save-settings.md`](patterns/save-settings.md) | Settings saved together |
| | [`patterns/settings-overview.md`](patterns/settings-overview.md) | Settings overview (Admin) |
| | [`patterns/search-page.md`](patterns/search-page.md) | Search page: criteria first, results below |
| | [`patterns/quick-view.md`](patterns/quick-view.md) | Quick view of a case or task in a large dialog |
| 4. Requirements | [`requirements/accessibility.md`](requirements/accessibility.md) | WCAG 2.1 AA, with known contrast failures in today's palette |
| | [`requirements/responsiveness.md`](requirements/responsiveness.md) | Breakpoints, narrow screens, zoom |

## Core principles (apply everywhere)

- **Standard MUI before custom.** If an MUI component or variant exists, use it with the theme's defaults. No custom colours, shadows or sizes in `sx`.
- **Minimalist.** No decoration that carries no information (coloured dots, icons next to every heading, gradients). When in doubt, pick the quietest option.
- **Important actions are visible.** Save, search and a page's main action are never hidden in a menu or behind hover.
- **English.** UI text and this guide are in English. Translations go through i18n.

## Not covered

Functionality and business rules, special exceptions, Gnist app (native). Gnist web can use the tokens and requirements, but the component rules are written for IS Suite (desktop first).

## For AI agents

Paste this into `AGENTS.md` / `CLAUDE.md` / `.github/copilot-instructions.md` in the repository that uses the guide. If you copy the guide into that repository, replace the URL with the path you copied it to.

```markdown
## UI style guide
Follow the IS Suite style guide for all UI work (React + MUI): https://github.com/nordialog/issuite-styleguide
- Before writing code, read styleguide-core.md (core rules and which file covers what), then only the component file for what you build, plus the pattern file for a new page type. Do not read styleguide-all.md if you have file access.
- Use the MUI theme in theme/theme.ts. Values (colour, spacing, typography, breakpoints) come from the theme; the numbers are in styleguide/tokens.json. Never hex, px spacing or fontSize in sx.
- Follow rules marked "Proposed" too, but mention it in the PR description.
- When you deviate from a rule, give its ID (e.g. BTN-03) and why.
- Run the "Check before PR" list at the bottom of each component file.
```

Agents working in this repository itself: see [`AGENTS.md`](../AGENTS.md).

## Rule ID prefixes

| Prefix | File | Prefix | File |
|---|---|---|---|
| STY, CLR, SPC, ICN, EMP | foundations.md | TYP | typography.md |
| BTN, TXT | components/buttons.md | SEL | components/selection-controls.md |
| FRM | components/form-fields.md | DG | components/data-grid.md |
| CRD | components/card.md | DLG, DRW, DIA | components/dialog-drawer.md |
| ALR, SNB | components/alert-snackbar.md | MNU | components/menus.md |
| BRC | components/breadcrumbs.md | TOP | components/top-menu.md |
| TAB | components/tabs.md | SPL | components/splitter.md |
| STA | components/states.md | PAT | patterns/*.md |
| DTP | components/date-picker.md | CHT | components/charts.md |
| SPN | components/side-panel.md | ACC | components/accordion.md |
| CMT | components/comments.md | UPL | components/file-upload.md |
| CHP | components/chip.md | | |
| A11Y | requirements/accessibility.md | RES | requirements/responsiveness.md |

## How the guide grows

- A new rule is a new row with the next ID, status `Proposed` and one right/wrong pair. The UX team sets `Adopted`.
- File names are the component name in English (`date-picker.md`, `tabs.md`).
- Start narrow: the components here appear everywhere. Others (tooltip, chips) are added when needed.
- Next step for enforcement: ESLint rules for what can be checked by machine (marked 🔧 in the rules), and screenshot tests of the patterns in light and dark mode.
