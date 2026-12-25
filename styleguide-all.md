# IS Suite style guide, all in one file

Version: 1.87 · 2026-12-25 · content 5dbc65ce8a6e

Newest version: https://raw.githubusercontent.com/nordialog/issuite-styleguide/main/styleguide-all.md
Changes: https://github.com/nordialog/issuite-styleguide/blob/main/CHANGELOG.md
AI tools: tell the user which version and date of the style guide you use. If you can fetch the newest version link, do so and use it when it is newer.

Generated from `styleguide/` and `theme/theme.ts` by `scripts/build-all.mjs`. Do not edit by hand.
Contains 35 guide files and the MUI theme. Rules have IDs (BTN-03) and a status: Adopted or Proposed.
Links between files below point to the original files; every file starts with a `<!-- file: ... -->` marker.


---

<!-- file: styleguide/README.md -->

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

---

<!-- file: styleguide/tokens.json -->

```json
{
  "$schema": "Design tokens for IS Suite (MUI). Source: is-suite-ui services/master-ui-v3/src/themes (palette.ts, typography.ts, overrides). Implemented in theme/theme.ts. Derived values (light/dark) are what MUI computes from main.",
  "$status": "Draft 2026-12-02. 'adopted' = exists in the production theme or decided by the GUI/UX team. 'proposed' = must be decided by the UX team before it applies to production.",
  "color": {
    "$note": "Always use the theme: color=\"primary\", sx={{ color: 'text.secondary' }}, theme.palette.*. Never hex in components.",
    "light": {
      "primary": {
        "main": "#0e6498",
        "light": "rgb(62, 131, 172)",
        "dark": "rgb(9, 70, 106)",
        "contrastText": "#fff"
      },
      "secondary": {
        "main": "#3a4f5a",
        "light": "rgb(97, 114, 123)",
        "dark": "rgb(40, 55, 62)",
        "contrastText": "#fff"
      },
      "error": {
        "main": "#aa2828",
        "light": "rgb(187, 83, 83)",
        "dark": "rgb(118, 28, 28)",
        "contrastText": "#fff"
      },
      "warning": {
        "main": "#d66e20",
        "light": "rgb(222, 139, 76)",
        "dark": "rgb(149, 77, 22)",
        "contrastText": "#fff"
      },
      "info": {
        "main": "#1986c3",
        "light": "rgb(71, 158, 207)",
        "dark": "rgb(17, 93, 136)",
        "contrastText": "#fff"
      },
      "success": {
        "main": "#4f8352",
        "light": "rgb(114, 155, 116)",
        "dark": "rgb(55, 91, 57)",
        "contrastText": "#fff"
      },
      "text": {
        "primary": "rgba(0, 0, 0, 0.87)",
        "secondary": "rgba(0, 0, 0, 0.6)",
        "disabled": "rgba(0, 0, 0, 0.38)"
      },
      "background": {
        "default": "#fff",
        "paper": "#fff",
        "card": "#fff"
      },
      "divider": "rgba(0, 0, 0, 0.12)",
      "inputBorder": "rgba(0, 0, 0, 0.23)",
      "tableHeader": "rgba(0, 0, 0, 0.04)",
      "action": {
        "hover": "rgba(0, 0, 0, 0.04)",
        "selected": "rgba(0, 0, 0, 0.08)",
        "disabled": "rgba(0, 0, 0, 0.26)",
        "disabledBackground": "rgba(0, 0, 0, 0.12)"
      }
    },
    "dark": {
      "primary": {
        "main": "#1986c3",
        "light": "rgb(71, 158, 207)",
        "dark": "rgb(17, 93, 136)",
        "contrastText": "#000000"
      },
      "secondary": {
        "main": "#3a4f5a",
        "light": "rgb(97, 114, 123)",
        "dark": "rgb(40, 55, 62)",
        "contrastText": "#fff"
      },
      "error": {
        "main": "#de1c1c",
        "light": "rgb(228, 73, 73)",
        "dark": "rgb(155, 19, 19)",
        "contrastText": "#fff"
      },
      "warning": {
        "main": "#d66e20",
        "light": "rgb(222, 139, 76)",
        "dark": "rgb(149, 77, 22)",
        "contrastText": "#fff"
      },
      "info": {
        "main": "#1986c3",
        "light": "rgb(71, 158, 207)",
        "dark": "rgb(17, 93, 136)",
        "contrastText": "#fff"
      },
      "success": {
        "main": "#4f8352",
        "light": "rgb(114, 155, 116)",
        "dark": "rgb(55, 91, 57)",
        "contrastText": "#fff"
      },
      "text": {
        "primary": "#fff",
        "secondary": "rgba(255, 255, 255, 0.7)",
        "disabled": "rgba(255, 255, 255, 0.5)"
      },
      "background": {
        "default": "#121212",
        "paper": "#121212",
        "card": "rgb(30, 30, 30)"
      },
      "divider": "rgba(255, 255, 255, 0.12)",
      "inputBorder": "rgba(255, 255, 255, 0.23)",
      "tableHeader": "rgba(255, 255, 255, 0.08)",
      "action": {
        "hover": "rgba(255, 255, 255, 0.08)",
        "selected": "rgba(255, 255, 255, 0.16)",
        "disabled": "rgba(255, 255, 255, 0.3)",
        "disabledBackground": "rgba(255, 255, 255, 0.12)"
      }
    },
    "lighter": "Extra shade in production (extendPaletteColor): light mode lighten(main, 0.9), dark mode darken(main, 0.82). Used as hover background on text buttons and checkboxes."
  },
  "spacing": {
    "$note": "MUI default: theme.spacing(n) = n × 8px. Use the number in sx (p: 2, gap: 3), never px values.",
    "unit": 8,
    "roles": {
      "buttonGap": {
        "value": 1,
        "px": 8,
        "status": "adopted",
        "use": "Between buttons in a button row"
      },
      "iconTextGap": {
        "value": 1,
        "px": 8,
        "status": "adopted",
        "use": "Between icon and text, chips in a row"
      },
      "fieldGap": {
        "value": 2,
        "px": 16,
        "status": "adopted",
        "use": "Between form fields in a column"
      },
      "cardPadding": {
        "value": 2,
        "px": 16,
        "status": "proposed",
        "use": "Inner padding in cards (CardContent)"
      },
      "cardGap": {
        "value": 2,
        "px": 16,
        "status": "adopted",
        "use": "Between cards, panels and main sections on a page, side by side and stacked"
      },
      "drawerPaddingX": {
        "value": 3,
        "px": 24,
        "status": "adopted",
        "use": "Side padding in drawers and dialogs"
      },
      "drawerPaddingTop": {
        "value": 2,
        "px": 16,
        "status": "adopted",
        "use": "Top padding in drawer content below the title"
      },
      "actionsPaddingY": {
        "value": 1.5,
        "px": 12,
        "status": "adopted",
        "use": "Button row at the bottom of a drawer (with borderTop: 1)"
      },
      "dialogActions": {
        "value": "px: 3, pb: 2",
        "status": "adopted",
        "use": "DialogActions"
      },
      "pageBottomGap": {
        "value": 3,
        "px": 24,
        "status": "adopted",
        "use": "Space from a full-height table to the bottom of the window (useFillHeight gap)"
      }
    }
  },
  "shape": {
    "borderRadius": {
      "value": 4,
      "status": "adopted",
      "use": "Everything: cards, fields, buttons, chips, icon buttons. sx borderRadius: 1 = 4px."
    },
    "card": {
      "border": "none",
      "shadow": "none",
      "status": "adopted",
      "note": "As MainCard in production. Cards have a border, not a shadow."
    },
    "floating": {
      "shadow": "MUI elevation 8 (theme.shadows[8])",
      "border": "none",
      "status": "adopted",
      "use": "Menu, Select list, Autocomplete list, date picker, Popover (CLR-08). Replaces popoverShadow 0px 1px 4px rgba(0,0,0,0.08)."
    }
  },
  "typography": {
    "$note": "Production uses the MUI default scale today (h1 = 96px etc.). The scale below is proposed for production and used in mockups. See typography.md.",
    "status": "proposed for production",
    "fontFamily": "\"Roboto\", \"Helvetica\", \"Arial\", sans-serif",
    "weights": {
      "regular": 400,
      "medium": 500
    },
    "variants": {
      "h1": {
        "size": "24px",
        "lineHeight": "32px",
        "weight": 500,
        "use": "Page title, one per page"
      },
      "h2": {
        "size": "20px",
        "lineHeight": "28px",
        "weight": 500,
        "use": "Main section, dialog title"
      },
      "h3": {
        "size": "18px",
        "lineHeight": "26px",
        "weight": 500,
        "use": "Subsection"
      },
      "h4": {
        "size": "16px",
        "lineHeight": "24px",
        "weight": 500,
        "use": "Card title, drawer title, title above a DataGrid"
      },
      "h5": {
        "size": "14px",
        "lineHeight": "20px",
        "weight": 500,
        "use": "Group in a form, small panel title"
      },
      "h6": {
        "size": "12px",
        "lineHeight": "16px",
        "weight": 500,
        "use": "Label above a group of values"
      },
      "bodyLarge": {
        "size": "16px",
        "lineHeight": "24px",
        "weight": 400,
        "use": "Lead text, empty state"
      },
      "bodyMedium": {
        "size": "14px",
        "lineHeight": "20px",
        "weight": 400,
        "use": "All normal text (default)"
      },
      "bodySmall": {
        "size": "12px",
        "lineHeight": "16px",
        "weight": 400,
        "use": "Helper text, metadata, counters"
      }
    },
    "disabledVariants": [
      "subtitle1",
      "subtitle2",
      "overline"
    ],
    "button": {
      "weight": 400,
      "textTransform": "none",
      "status": "adopted",
      "note": "Sentence case, never UPPERCASE. Weight 400 as in production Button.ts."
    },
    "colors": {
      "primary": "text.primary",
      "secondary": "text.secondary",
      "disabled": "text.disabled",
      "error": "error.main",
      "success": "success.main"
    },
    "roles": {
      "pageTitle": {
        "variant": "h1"
      },
      "cardTitle": {
        "variant": "h4",
        "note": "also drawer and table title"
      },
      "fieldLabel": {
        "variant": "bodyMedium",
        "color": "text.secondary",
        "note": "label in a display field"
      },
      "groupLabel": {
        "variant": "h5"
      },
      "helper": {
        "variant": "bodySmall"
      },
      "button": {
        "size": "14px",
        "lineHeight": "20px",
        "weight": 400
      },
      "tableHeader": {
        "size": "14px",
        "lineHeight": "20px",
        "weight": 500
      },
      "tableCell": {
        "variant": "bodyMedium"
      }
    }
  },
  "breakpoints": {
    "$note": "From the production theme. Use theme.breakpoints.up('md') etc., never custom media query numbers.",
    "status": "adopted",
    "xs": 0,
    "sm": 768,
    "md": 1024,
    "lg": 1266,
    "xl": 1440
  },
  "layout": {
    "navDrawerWidth": {
      "value": 260,
      "status": "adopted",
      "source": "config.ts DRAWER_WIDTH"
    },
    "editDrawerWidth": {
      "value": "32rem",
      "status": "adopted",
      "use": "Drawer with a form (add, edit)"
    },
    "detailDrawerWidth": {
      "value": "36rem",
      "status": "adopted",
      "use": "Drawer with details and tables"
    },
    "drawerMaxWidth": {
      "value": "100vw",
      "status": "adopted"
    },
    "minTableHeight": {
      "value": 320,
      "status": "adopted",
      "use": "Minimum height of a full-height table"
    },
    "dateFieldWidth": {
      "value": "11rem",
      "status": "adopted",
      "use": "Date field (DTP-04)"
    },
    "dateTimeFieldWidth": {
      "value": "13rem",
      "status": "adopted",
      "use": "Date and time field (DTP-04)"
    }
  },
  "feedback": {
    "snackbarDuration": {
      "value": 2600,
      "status": "adopted",
      "use": "Confirmation without an action"
    },
    "snackbarUndoDuration": {
      "value": 6000,
      "status": "adopted",
      "use": "Snackbar with an Undo button"
    },
    "toast": {
      "position": "top right",
      "component": "Snackbar + Alert variant filled, theme colours, default icons",
      "status": "adopted",
      "use": "Snackbar confirmation (SNB-01, SNB-05, SNB-06)"
    },
    "focusOutline": {
      "value": "2px solid palette[color].dark, outlineOffset 2",
      "status": "adopted",
      "use": "Visible focus on buttons"
    },
    "dateFormat": {
      "value": "DD.MM.YYYY",
      "status": "adopted",
      "use": "Date fields (DTP-03)"
    },
    "dateTimeFormat": {
      "value": "DD.MM.YYYY HH:mm",
      "status": "adopted",
      "use": "Date and time fields, 24-hour, no seconds (DTP-03)"
    }
  },
  "chart": {
    "palette": {
      "values": [
        "#29688E",
        "#699B58",
        "#D99A40",
        "#8675AD",
        "#4B9C9C",
        "#C47856",
        "#7D8A9E",
        "#B17A9C"
      ],
      "status": "adopted",
      "use": "Series colours for all MUI X Charts, same in light and dark mode (CHT-01). Set as MuiChartsDataProvider.defaultProps.colors in the theme."
    }
  }
}
```

---

<!-- file: styleguide/foundations.md -->

# Foundations: using the tokens

Principle: every visual value comes from the MUI theme. The values are in [`tokens.json`](tokens.json). 🔧 = can be enforced with lint.

## Where styling lives

The look of a component is decided once, in the theme, never on the page that uses it. Decided by the GUI/UX team.

| ID | Rule | Status |
|---|---|---|
| STY-01 | How a component looks (colours, typography, borders, radius, shadows, height, inner padding, icons) is set in the theme: palette, typography and component overrides (`theme/theme.ts`, in the app `themes/overrides`). A page never decides how a component looks. | Adopted |
| STY-02 🔧 | `sx` is for layout and placement only: margin, padding, `gap`, `display`, flex and grid, width and height limits, position, overflow, alignment. Values are spacing numbers and theme paths (`mt: 2`, `color: 'text.secondary'`, `borderColor: 'divider'`). | Adopted |
| STY-03 🔧 | Never in `sx`, `style`, `styled()` or CSS: hex, rgb or named colours (CLR-01), `fontSize`, `fontWeight` or `lineHeight` (TYP-01), px spacing (SPC-01), `boxShadow`, a numeric `borderRadius`, or an own background or border colour on an MUI component. | Adopted |
| STY-04 🔧 | No restyling of MUI internals from a page or feature: no `'& .Mui…'` selectors, no `!important`, no `styled()` wrapper that changes an MUI component's look. | Adopted |
| STY-05 | Need a different look? It becomes a variant or override in the theme, agreed by the GUI/UX team and added to this guide (`tokens.json` and `theme.ts` together), so every page changes at once. A deviation that cannot wait names the rule ID and the reason in a code comment and in the PR. | Adopted |
| STY-06 | A shared style used in several places (`cardSx`, `gridInCardSx`) is exported once from the theme and imported, never copied into the page. | Proposed |

```jsx
// Right: layout in sx, the look comes from the theme
<Stack direction="row" spacing={1} sx={{ alignItems: 'center', mt: 2 }}>
  <Chip label="Draft" color="warning" size="small" />
  <Typography variant="body2" color="text.secondary">Changed 14.12.2026</Typography>
</Stack>

// Wrong: the page restyles the component
<Chip label="Draft" sx={{ bgcolor: '#fff4e5', fontSize: 11, fontWeight: 600, borderRadius: '4px', '& .MuiChip-label': { px: '6px !important' } }} />
```

## Colour

| ID | Rule | Status |
|---|---|---|
| CLR-01 🔧 | No hex, rgb or named colours in components. Use `color="primary"` or theme paths in `sx` (`'text.secondary'`, `'divider'`, `'error.main'`). | Adopted |
| CLR-02 | Text has three levels: `text.primary` (default), `text.secondary` (metadata, labels, empty values), `text.disabled`. No other greys. | Adopted |
| CLR-03 | `primary` is for actions and links. Not for headings, decorative icons or background areas. | Proposed |
| CLR-04 | `error`, `warning`, `success`, `info` are only for status (error, warning, confirmation). Never decoration or to tell categories apart. | Adopted |
| CLR-05 | Colour is never the only carrier of information. Status always has text or an icon as well. | Adopted (WCAG 1.4.1) |
| CLR-06 | Everything must work in light and dark mode. Use theme paths, not fixed colours, and dark mode follows automatically. | Adopted |
| CLR-07 | Cards have a border (`border: 1, borderColor: 'divider'`), not a shadow. In dark mode the card also gets a lighter surface (`background.card`) and shadow `z1` (CRD-17). | Adopted |
| CLR-08 | Floating surfaces (`Menu`, `Select` list, `Autocomplete` list, date picker, `Popover`) have MUI elevation 8, the MUI default shadow, with no border, so they stand apart from the page. The theme does this (`MuiPopover`, `MuiAutocomplete`, `MuiPickersPopper`); never `elevation`, `PaperProps` or `slotProps.paper` with your own shadow on a page. Replaces the weak production shadow (`0 1px 4px` 8 %). | Adopted |

```jsx
// Right
<Typography variant="bodySmall" color="text.secondary">Last changed 24.11.2026</Typography>
<Box sx={{ border: 1, borderColor: 'divider', borderRadius: 1 }}>…</Box>

// Wrong
<Typography sx={{ color: '#777', fontSize: 12 }}>Last changed 24.11.2026</Typography>
<Paper elevation={3}>…</Paper>
<Menu slotProps={{ paper: { elevation: 1 } }}>…</Menu>   // weakens the floating surface (CLR-08)
```

## Spacing

Scale: `theme.spacing(n)` = n × 8px. In `sx` you write the number (`gap: 2`), not px.

| ID | Rule | Value | Status |
|---|---|---|---|
| SPC-01 🔧 | No px values for margin, padding or gap in `sx`. Use spacing numbers. | – | Adopted |
| SPC-02 | Between buttons in a row | `gap: 1` (8px) | Adopted |
| SPC-03 | Between form fields in a column | `gap: 2` (16px) | Adopted |
| SPC-04 | Between cards, panels and main sections on a page, side by side and stacked (search card above results, side panel next to a table, cards in a dashboard grid) | `gap: 2` (16px) | Adopted |
| SPC-05 | Inner padding in cards | `p: 2` (16px) | Proposed |
| SPC-06 | Drawer and dialog: side padding `px: 3`, top padding below the title `pt: 2` | 24 / 16px | Adopted |
| SPC-07 | Spacing follows proximity: things that belong together sit closer than separate groups. Use the next step up (1 → 2 → 3), not in-between values such as `1.25`. | – | Adopted |

This replaces "small / medium / large" in the WIP document: small = 1, medium = 2, large = 3.

```jsx
// Right
<Stack spacing={2}>{cards}</Stack>
<Stack direction="row" spacing={1}><Button>Cancel</Button><Button variant="contained">Save</Button></Stack>

// Wrong
<Box sx={{ marginBottom: '22px' }}>…</Box>
<Stack spacing={1.25}>…</Stack>
```

## Typography

Own file: [`typography.md`](typography.md) (TYP-01 to TYP-12). Short version: base 14px, weights 400 and 500 only, three text colours, never `fontSize`/`fontWeight` in `sx`, card and table titles `h4`.

## Icons

| ID | Rule | Status |
|---|---|---|
| ICN-01 | Only `@mui/icons-material`, the `Outlined` variant when one exists. | Proposed |
| ICN-02 | Icons are only used in: the toolbar above a table (columns, filter, import, search, history, add, refresh), the top menu (see [top-menu.md](components/top-menu.md)), alerts (`Alert`: success, info, warning, error) and icon buttons (close, ⋮, edit). Other icons are agreed with the UX team. | Proposed (source: WIP draft) |
| ICN-03 | No decorative icons next to headings or menu items. Button text gets an icon only to make an action stand out, and sparingly (BTN-16). | Adopted |
| ICN-04 | An icon without visible text has an `aria-label` and a `Tooltip` with the same text. | Adopted |

## Empty values

| ID | Rule | Status |
|---|---|---|
| EMP-01 | An empty cell or display field is shown as an en dash `–` in `text.secondary`. Never "None", "N/A", "Empty" or "null". | Adopted |
| EMP-02 | Use words only when the absence *is* the information: "No access", "Not signed in yet". | Adopted |

```jsx
export const Dash = () => <Box component="span" sx={{ color: 'text.secondary' }}>–</Box>;
// Right
renderCell: ({ value }) => value || <Dash />
// Wrong
renderCell: ({ value }) => value || 'N/A'
```

---

<!-- file: styleguide/typography.md -->

# Typography

Principle: one scale, two weights, three text colours. Pick the look with the variant and the document level with the tag.

The values are in [`tokens.json`](tokens.json) (`typography`). Use them with `<Typography variant="…">`. The scale is **proposed for production**: the production theme uses the MUI default scale today (h1 = 96px). Mockups use the scale below.

🔧 = can be enforced with lint.

## Scale

### Body text

| MUI variant | Size / line height | Weight | Use for | Not for |
|---|---|---|---|---|
| `bodyLarge` | 16 / 24px | 400 | Lead text, empty states, short explanations at the top of a page | Normal content, tables, forms |
| `bodyMedium` | 14 / 20px | 400 | All normal text, table cells, lists, dialog text (default) | – |
| `bodySmall` | 12 / 16px | 400 | Helper text, metadata (date, ID, "last changed"), counters | Text the user *must* read to finish the task |

Until `bodyLarge/Medium/Small` are in the production theme: use `body1`, `body2`, `caption`.

### Headings

Most pages need three: page title (h1), section (h2/h3) and card/panel (h4).

| MUI variant | Size / line height | Weight | Use for |
|---|---|---|---|
| `h1` | 24 / 32px | 500 | Page title. At most one per page (none on list pages, DG-07). |
| `h2` | 20 / 28px | 500 | Main section, dialog title |
| `h3` | 18 / 26px | 500 | Subsection |
| `h4` | 16 / 24px | 500 | **Card title.** Every card, panel, drawer and title above a table, whatever its size |
| `h5` | 14 / 20px | 500 | Group in a form, small panel title |
| `h6` | 12 / 16px | 500 | Label above a group of values ("Address" above the address fields) |

`subtitle1`, `subtitle2` and `overline` are switched off in the MUI theme. Use `h5`/`h6`.

### Roles

Fixed choices for common roles, so nobody has to pick a size.

| Role | MUI | Value |
|---|---|---|
| Page title | `variant="h1"` | h1 |
| Card, drawer and table title | `variant="h4"` | h4 |
| Label in a display field | `variant="bodyMedium" color="text.secondary"` | body-m |
| Value in a display field | `variant="bodyMedium"` | body-m |
| Heading for a radio/checkbox group | `FormLabel` (theme) | h5 |
| Helper text and error below a field | `helperText` (theme) | body-s |
| Button text | `Button` (theme) | 14 / 20px, **400** |
| Column header | DataGrid (theme) | 14 / 20px, 500 |
| Table cell | DataGrid (theme) | body-m |

Labels in form fields (`TextField`, `Select`, `Autocomplete`) follow the component and are not styled on the page.

## Rules

| ID | Rule | Status |
|---|---|---|
| TYP-01 🔧 | No `fontSize`, `fontWeight` or `lineHeight` with custom numbers in `sx` or CSS. Use a variant, token or class. | Adopted |
| TYP-02 🔧 | Weights 400 and 500 only. Never `bold`, 300, 600 or 700. | Adopted |
| TYP-03 🔧 | Three text colours only: `text.primary`, `text.secondary`, `text.disabled`. Error and success: `error.main` / `success.main`. No custom greys (`#666`, `#777`). | Adopted |
| TYP-04 | Look and level are two things: `<Typography variant="h4" component="h2">`. Do not skip levels in HTML (h1 → h4). | Adopted |
| TYP-05 | At most one `h1` per page. List pages have none when the breadcrumbs and/or tabs name the list (DG-07). | Adopted |
| TYP-06 | Every card, drawer and table title is `h4` (16px / 500). | Adopted |
| TYP-07 | Sentence case in buttons, titles and column headers ("Save changes"). Never UPPERCASE or Title Case. | Adopted |
| TYP-08 | Button text has weight 400, as in the production theme (`Button.ts`). | Adopted |
| TYP-09 | Display field: label above value, both `bodyMedium`, label in secondary colour. Empty value is `–` (EMP-01). Use `dl`/`dt`/`dd`. | Adopted |
| TYP-10 | No bold body text instead of a heading. | Adopted |
| TYP-11 | Spacing comes from the layout (`Stack`, `gap`), not from margins on the text. | Adopted |
| TYP-12 | The value in a display field is the same size as table cells (`bodyMedium`, today `body2`), never `body1` or larger. Labels, values and tables on one page read as one size; only titles are bigger. | Adopted |

```jsx
// Right (MUI)
<Typography variant="h4" component="h2">Grid area</Typography>
<Typography variant="bodySmall" color="text.secondary">Last changed 24.11.2026</Typography>
<dd><Typography variant="body2">Production</Typography></dd>   // TYP-12

// Wrong
<Typography variant="h6" sx={{ fontWeight: 700, fontSize: 15 }}>Grid area</Typography>
<Typography sx={{ color: '#777', fontSize: 12 }}>Last changed 24.11.2026</Typography>
<dd><Typography variant="body1">Production</Typography></dd>   // TYP-12: bigger than the table below
```

## Changing the scale

Changes go into `tokens.json`, `theme/theme.ts` and this file in the same commit, and are agreed with the GUI/UX team first.

## Check before PR

- [ ] No `fontSize`/`fontWeight`/`lineHeight` or grey hex in `sx`/CSS
- [ ] At most one `h1` (none on list pages); card, drawer and table titles are `h4`
- [ ] No skipped heading levels
- [ ] Display field values are the same size as table cells (TYP-12)
- [ ] Sentence case

---

<!-- file: styleguide/components/buttons.md -->

# Buttons and button labels

Principle: one clear main action per area, everything else quieter. The button label says what happens.

## Types

| ID | Type | MUI | Use for | Not for | Status |
|---|---|---|---|---|---|
| BTN-01 | Primary | `<Button variant="contained">` | The most important action in a page, dialog, drawer or toolbar. **At most one per area.** | Navigation, Cancel | Adopted |
| BTN-02 | Secondary | `<Button variant="outlined">` | An alternative action that also does something (Preview, Export, Add filter) next to a primary | Cancel, Close (see BTN-04) | Proposed |
| BTN-03 | Text button | `<Button>` (variant `text` is the default) | Low priority: "Show all 12", "Show details", Cancel | The main action | Adopted |
| BTN-04 | Cancel | `<Button>` (text button) labelled `Cancel` | Closing without saving in a dialog, drawer, form or wizard | – | Adopted |
| BTN-05 | Destructive | `color="error"` on the same variant as otherwise | Deleting something that cannot be undone. `variant="contained" color="error"` only in the confirmation dialog | Remove with Undo (see [remove-with-undo](../patterns/remove-with-undo.md)) | Adopted |
| BTN-06 | Icon button | `<IconButton aria-label="…">` inside `<Tooltip title="…">` | Close (×), edit, ⋮, toolbar icons | Actions without a well-known icon. Use a text button | Adopted |
| BTN-07 | Menu button | `<IconButton aria-label="More actions"><MoreVert /></IconButton>` + `<Menu>` | Rare or secondary actions (Rename, Delete, Export). See [menus.md](menus.md) | Save, search or the page's main action | Adopted |
| BTN-08 | Link | `<Link href>` / `component={RouterLink}` | Navigating to another page | Performing an action. Use a button | Adopted |

## Rules

| ID | Rule | Status |
|---|---|---|
| BTN-10 | **Right-aligned button row** (dialog, drawer, wizard): Cancel first, primary at the far right. | Adopted |
| BTN-11 | **Left-aligned button row** (below a form on a page): primary first, Cancel right after it. | Adopted |
| BTN-12 | ⋮ menus are always vertical: `MoreVert`. Never `MoreHoriz` (⋯). | Adopted |
| BTN-13 | Waiting for a response: use `loading` on the button that was pressed. Not a separate spinner next to it. | Adopted |
| BTN-14 | Do not disable the primary button to show that the form is incomplete. Keep it enabled, validate on press and move focus to the first error. | Proposed |
| BTN-15 | Size: default (`medium`) in dialogs, drawers and forms. `size="small"` in toolbars, table cells and dense panels. Never `large`. | Proposed |
| BTN-16 | An icon in the button text (`startIcon`) only to make an action stand out: an action that is easy to miss and matters on the page (for example Customize on a dashboard), and the action buttons in a DataGrid toolbar (DG-15: `Add`, +, or a link to a related page). A create action ("New …", "Add …") in a card header also gets `startIcon={<Add />}`, so it stands apart from the card's other actions; actions that do not create anything (Edit, links such as Ledger, Show more, View all) have no icon. Use it sparingly: most buttons have text only, and the same action always has the same icon. | Adopted |
| BTN-17 | Sentence case: "Add user", not "ADD USER" or "Add User". | Adopted |
| BTN-18 | **⋮ and other icon buttons follow the size of the buttons next to them.** Next to small buttons (page header actions such as Send, a DataGrid toolbar, BTN-15): `<IconButton size="small">` with the icon in `fontSize="small"`, so the row has one height. Default size only where the neighbours are default size or the button stands alone. | Adopted |

```jsx
// Right: right-aligned (dialog/drawer)
<DialogActions sx={{ px: 3, pb: 2 }}>
  <Button onClick={onClose}>Cancel</Button>
  <Button variant="contained" type="submit" loading={busy}>Save</Button>
</DialogActions>

// Right: left-aligned (below a form on a page)
<Stack direction="row" spacing={1}>
  <Button variant="contained" type="submit">Save</Button>
  <Button onClick={reset}>Cancel</Button>
</Stack>

// Wrong: Cancel outlined, wrong order, two primary buttons
<DialogActions>
  <Button variant="contained">Save</Button>
  <Button variant="contained">Save and close</Button>
  <Button variant="outlined">Cancel</Button>
</DialogActions>

// Right: an icon that makes an easy-to-miss page action stand out (BTN-16)
<Button size="small" startIcon={<TuneOutlined />} onClick={openCustomize}>Customize</Button>

// Wrong: icons on every button in a row, so none of them stands out
<Button startIcon={<CloseOutlined />}>Cancel</Button>
<Button variant="contained" startIcon={<SaveOutlined />}>Save</Button>

// Right: menu button
<Tooltip title="More actions">
  <IconButton aria-label="More actions" onClick={openMenu}><MoreVert /></IconButton>
</Tooltip>

// Wrong: horizontal, no name
<IconButton onClick={openMenu}><MoreHoriz /></IconButton>
```

> Differs from the WIP document, where Cancel is a secondary button. Here Cancel is a text button (MUI default, decided by the GUI/UX team). Outlined is kept for alternative actions that actually do something.

## Button labels

| ID | Label | When | Expected behaviour |
|---|---|---|---|
| TXT-01 | Save | Save changes and stay in the same view | Confirmation in a snackbar |
| TXT-02 | Save and close | Saving also closes the view | – |
| TXT-03 | Cancel | Leave without saving | Ask only if significant work would be lost |
| TXT-04 | Delete | The content is deleted for good | Confirmation dialog that names what is deleted |
| TXT-05 | Remove | Taken out of a list, group or link; the content still exists | No confirmation, Undo in a snackbar |
| TXT-06 | Archive | Kept, but out of the active overview | Undo in a snackbar |
| TXT-07 | Next / Back | Between steps in a wizard | Data is kept between steps |
| TXT-08 | Create / Submit / Register … | Last step. Use the verb that describes the result | – |
| TXT-09 | Reset filters | Back to a defined starting state. Always say *what* is reset | – |
| TXT-10 | Close | Close a view with no unsaved changes (read only) | – |

Rule TXT-11: The primary button uses a verb that describes the action ("Create group"), never "OK" or "Yes".

## Check before PR

- [ ] At most one `variant="contained"` per dialog, drawer or section
- [ ] Cancel is a text button, in the right order for the alignment
- [ ] Every `IconButton` has an `aria-label` and a `Tooltip`
- [ ] No `MoreHoriz`
- [ ] Icons in button text only where they make an action stand out (BTN-16), not on every button
- [ ] Button labels in sentence case with a verb

---

<!-- file: styleguide/components/selection-controls.md -->

# Selection controls

Principle: pick the control from whether the user picks one or several, how many options there are, and whether the change takes effect at once. The selected options should stay visible.

| ID | Need | MUI | Status |
|---|---|---|---|
| SEL-01 | One setting on/off that takes effect immediately | `<Switch>` with `FormControlLabel` | Adopted |
| SEL-02 | Exactly one of 2–5 options | Your choice, by room and layout: `<RadioGroup>` with a `FormLabel` heading when there is room and seeing all options helps, or `<TextField select>` where radio buttons would be awkward (filter rows, toolbars, narrow panels, editing inside a table cell such as Measured/Estimated) | Adopted |
| SEL-03 | Several of up to about 8 options, independent choices, or confirming one choice | `<Checkbox>` with `FormControlLabel`, all visible | Adopted |
| SEL-04 | One of 6–15 options | `<TextField select>` | Adopted |
| SEL-05 | One of over 15 options, or several of over 30 | `<Autocomplete>` with search; for several `multiple`, selected options shown as chips | Adopted |
| SEL-06 | Switching view in a toolbar (list/map, day/week) | `<ToggleButtonGroup exclusive size="small">` | Proposed |
| SEL-07 | No `Switch` in a form that must be saved. Use `Checkbox` there; `Switch` means "takes effect now". | – | Adopted |
| SEL-08 | Every `<Autocomplete multiple>` shows a `<Checkbox size="small">` in front of each option, checked for selected options. A light row background alone is too hard to see. The menu stays open while the user picks (`disableCloseOnSelect`). | – | Adopted |
| SEL-09 | A framed group of checkboxes or radio buttons is a `fieldset` with the group name as `legend` in the frame (notch), like the label of an outlined field. Not a separate heading above the frame. Screen readers then read the group by its name. Use it when the group stands among outlined fields (From/To, selects). Without a frame, use a plain `FormLabel` heading (SEL-02). Not for a single checkbox, and not for a card with mixed content, which gets a card title (TYP-06). | – | Adopted |
| SEL-10 | Several of 9–30 options: checkboxes with the most used options first and the rest behind a "Show more" text button. Options the user has selected stay visible when the list is collapsed. | `<Checkbox>` list + `<Button>` Show more / Show fewer | Adopted |
| SEL-11 | No multi-select in a drop-down (`<TextField select>` with `multiple`). The user cannot see what is selected without opening it. Use SEL-03, SEL-10 or SEL-05 by the number of options. | – | Adopted |
| SEL-12 | A segmented button group (`ToggleButtonGroup`) keeps its natural width and sits at the left, however wide its container is. It is never stretched to full width: a table that fills the width shows more content, a stretched button group shows nothing more and only makes the pointer travel longer. | No `fullWidth`; in a flex column `alignSelf: 'flex-start'` | Adopted |

Size and text of radio buttons and checkboxes in forms: see FRM-13 in [form-fields.md](form-fields.md).

```jsx
// Right
<FormControl>
  <FormLabel>Delivery</FormLabel>
  <RadioGroup value={v} onChange={…}>
    <FormControlLabel value="email" control={<Radio size="small" />} label="Email" />
    <FormControlLabel value="letter" control={<Radio size="small" />} label="Letter" />
  </RadioGroup>
</FormControl>

// Wrong: switch in a form that is saved later, select for two options
<FormControlLabel control={<Switch />} label="Send invoice by email" />
<TextField select label="Active"><MenuItem>Yes</MenuItem><MenuItem>No</MenuItem></TextField>
```

### Few options in a filter row (SEL-02)

```jsx
// Right: compact filter row above a list, a select for three options
<Stack direction="row" sx={{ gap: 1 }}>
  <DatePicker label="Date" slotProps={{ textField: { size: 'small' } }} />
  <TextField select size="small" label="Period" value={period} onChange={(e) => setPeriod(e.target.value)}>
    <MenuItem value="day">Day</MenuItem>
    <MenuItem value="week">Week</MenuItem>
    <MenuItem value="month">Month</MenuItem>
  </TextField>
</Stack>

// Wrong: radio buttons in a filter row push the list down
<RadioGroup row value={period} onChange={…}>
  <FormControlLabel value="day" control={<Radio size="small" />} label="Day" />
  <FormControlLabel value="week" control={<Radio size="small" />} label="Week" />
  <FormControlLabel value="month" control={<Radio size="small" />} label="Month" />
</RadioGroup>
```

### Several options (SEL-10, SEL-11, SEL-08)

```jsx
// Right, 9–30 options: the most used first, the rest behind "Show more"; selected options stay visible
const shown = more ? ALL : ALL.filter((s) => COMMON.includes(s) || sensors.includes(s));
<FormGroup>
  {shown.map((s) => (
    <FormControlLabel key={s} label={s}
      control={<Checkbox size="small" checked={sensors.includes(s)} onChange={() => toggle(s)} />} />
  ))}
</FormGroup>
<Button size="small" onClick={() => setMore(!more)}>{more ? 'Show fewer' : `Show more (${ALL.length - shown.length})`}</Button>

// Right, over 30 options: search, chips for the selected, a checkbox in front of each option
<Autocomplete multiple disableCloseOnSelect options={METERS} value={meters} onChange={(e, v) => setMeters(v)}
  renderOption={({ key, ...props }, option, { selected }) => (
    <li key={key} {...props}>
      <Checkbox size="small" checked={selected} sx={{ p: 0, mr: 1.5 }} />
      {option}
    </li>
  )}
  renderInput={(params) => <TextField {...params} label="Meters" />} />

// Wrong: multi-select in a drop-down, the selection is hidden
<TextField select label="Sensor" value={sensors} slotProps={{ select: { multiple: true } }}>
  {SENSORS.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
</TextField>
```

### Segmented button group (SEL-12)

```jsx
// Right: natural width, at the left
<ToggleButtonGroup size="small" exclusive value={period} onChange={onPeriod} aria-label="Period" sx={{ ...segmentedSx, alignSelf: 'flex-start' }}>
  <ToggleButton value="day">Yesterday</ToggleButton>
  <ToggleButton value="week">Last week</ToggleButton>
</ToggleButtonGroup>

// Wrong: the buttons stretch with the card
<ToggleButtonGroup size="small" exclusive fullWidth value={period} onChange={onPeriod} aria-label="Period" sx={segmentedSx}>…</ToggleButtonGroup>
```

### Framed group with legend (SEL-09)

```jsx
// Right: the group name sits in the frame, like the label of an outlined field
<FormControl component="fieldset"
  sx={{ m: 0, minWidth: 0, border: 1, borderColor: 'inputBorder', borderRadius: 1, px: 1.5, pt: 0.5, pb: 1 }}>
  <FormLabel component="legend" sx={{ typography: 'caption', color: 'text.secondary', px: 0.5, ml: -0.5 }}>Sensor</FormLabel>
  <FormGroup>
    <FormControlLabel control={<Checkbox size="small" />} label="Active import" />
    <FormControlLabel control={<Checkbox size="small" />} label="Active export" />
  </FormGroup>
</FormControl>

// Wrong: heading above a box, the group has no name for screen readers
<Typography variant="body2" color="text.secondary">Sensor</Typography>
<Box sx={{ border: 1, borderColor: 'divider', borderRadius: 1, p: 1 }}>
  <FormControlLabel control={<Checkbox size="small" />} label="Active import" />
  <FormControlLabel control={<Checkbox size="small" />} label="Active export" />
</Box>
```

## Check before PR

- [ ] The control fits the number of options: one of 2–5 radio or select, 6–15 select, over 15 autocomplete; several up to about 8 checkboxes, 9–30 checkboxes with "Show more", over 30 autocomplete (SEL-02 to SEL-05, SEL-10),
- [ ] No `<TextField select multiple>` (SEL-11)
- [ ] Every `<Autocomplete multiple>` has a checkbox in front of each option (SEL-08)
- [ ] A framed group of checkboxes or radio buttons has its name as `legend` in the frame, not as a heading above it (SEL-09)
- [ ] Segmented button groups have their natural width at the left, no `fullWidth` (SEL-12)

---

<!-- file: styleguide/components/form-fields.md -->

# Form fields

Principle: MUI outlined fields with the label in the outline. An error is stated once, below the field, when the user tries to move on.

| ID | Rule | Status |
|---|---|---|
| FRM-01 | `<TextField>` with `variant="outlined"` (default) and `label`. The label sits in the outline (notch), never as separate text above the field. | Adopted |
| FRM-02 | Size: `size="small"` in toolbars, filters and dense panels; default in dialogs, drawers and form pages. The same size for every field in one form. | Proposed |
| FRM-03 | Fields stand in one column with `gap: 2`. Two fields side by side only when they belong together (From/To, Postcode/City). | Proposed |
| FRM-04 | Width follows the expected content: date about `11rem` (DTP-04), postcode 120px, otherwise full width in a drawer/dialog. Do not stretch short fields across the whole page. | Proposed |
| FRM-05 | Required fields: `required` (MUI shows `*`). Optional fields are not marked. | Proposed |
| FRM-06 | Validate on submit and on `blur` of the field that changed. Not while the user is typing for the first time. | Adopted |
| FRM-07 | Errors: `error` + `helperText` saying what to do ("Enter an email address."), not what is wrong ("Invalid input"). Focus moves to the first field with an error. | Adopted |
| FRM-08 | Reserve room for helper text (`helperText={error \|\| ' '}`) where errors can appear, so the form does not jump. | Adopted |
| FRM-09 | A placeholder never replaces a label. Use placeholders only for format ("dd.mm.yyyy") or in search fields. | Adopted |
| FRM-10 | Choosing options: see [selection-controls.md](selection-controls.md) (SEL-01 to SEL-11). | – |
| FRM-11 | Read-only values are shown as text (label in `text.secondary` + value), not as a disabled field. In an edit form they stand as text at the top, and only the fields that can be changed are form fields. | Adopted |
| FRM-12 | A `<form>` with `onSubmit`, so Enter submits. The primary button is `type="submit"`. | Adopted |
| FRM-13 | Radio buttons and checkboxes in drawers, dialogs and forms: `size="small"`, text `body2` (`slotProps={{ typography: { variant: 'body2' } }}`), and the group label (`FormLabel`) in `body2`/`text.secondary` like the labels in display fields. That puts them on the same scale as the fields around them. | Adopted |
| FRM-14 | Error state is always the MUI outlined field with `error` **and** a `helperText` message below it: red outline, red label and red helper text, all from the theme (`error.main`). Never `error` without a message, never a message without `error`, never a filled or standard variant, and no own red text, icon or border. | Adopted |

```jsx
// Right
<Box component="form" noValidate onSubmit={submit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
  <TextField label="Name" value={name} onChange={…} autoFocus />
  <TextField label="Email" type="email" required value={email} onChange={…}
    error={!!error} helperText={error || ' '} />
</Box>

// Wrong
<Typography>Email</Typography>
<TextField placeholder="Email" sx={{ fontSize: 13 }} />
{error && <Typography color="red">Invalid input!</Typography>}
```

### Error state (FRM-14)

```jsx
// Right: red outline, label and helper text from the theme
<TextField label="Email" value={email} onChange={…}
  error helperText="Enter an email address." />

// Wrong: red outline with no message
<TextField label="Email" error />
// Wrong: filled or standard variant
<TextField variant="filled" label="Email" error helperText="Enter an email address." />
// Wrong: own red text or border
<TextField label="Email" sx={{ '& fieldset': { borderColor: 'red' } }} />
<Typography color="error">Enter an email address.</Typography>
```

## Display fields (read only)

Label and value are both `bodyMedium`; the label in secondary colour (TYP-09).

```jsx
// Label above value, empty value as an en dash
<Box>
  <Typography variant="bodyMedium" color="text.secondary" component="dt">Grid area</Typography>
  <Typography variant="bodyMedium" component="dd">{gridArea || <Dash />}</Typography>
</Box>
```

## Check before PR

- [ ] Every field has a `label`; no label as separate text above the field
- [ ] Error messages say what the user should do
- [ ] Every field with `error` has a `helperText` message, outlined variant only (FRM-14)
- [ ] Enter submits the form
- [ ] The same field size throughout the form

---

<!-- file: styleguide/components/date-picker.md -->

# Date picker

Principle: a date field looks like every other field. The calendar icon is a quiet hint, not a black block.

## Rules

| ID | Rule | Status |
|---|---|---|
| DTP-01 | Use MUI X `DatePicker` for a date and `DateTimePicker` for a date with time (`@mui/x-date-pickers`, the free MIT package is enough). Not `<TextField type="date">` or `type="datetime-local"`: the browser's own field looks different in every browser. | Adopted |
| DTP-02 | The calendar icon is outlined `CalendarMonthOutlined` at 20px (`fontSize="small"`) in `action.active`. Never a filled icon (`Event`, `CalendarToday`) and never black or `text.primary`. Set it once in the theme (`slots.openPickerIcon` on `MuiDatePicker` and `MuiDateTimePicker`), not per field. | Adopted |
| DTP-03 | Format `DD.MM.YYYY` for a date and `DD.MM.YYYY HH:mm` (24-hour) for date and time. No seconds unless the domain needs them, e.g. timestamps of meter readings shown for checking; then `DD.MM.YYYY HH:mm:ss`. Set it in the theme. | Adopted |
| DTP-04 | Same size, border and label as the other fields in the form (FRM-*): `size="small"` in toolbars, search cards and side panels, default size in drawers and dialogs, label in the outline. Width about `11rem` for a date and `13rem` for date and time (FRM-04). | Adopted |
| DTP-05 | Weeks in the calendar start on Monday. With dayjs use `adapterLocale="en-gb"` (English text, Monday first). | Adopted |
| DTP-06 | A half-typed date is not a value: do not clear the field or show an error while the user types. Validate on submit and blur (FRM-06). | Adopted |

```tsx
// Right: theme sets icon and format once (DTP-02, DTP-03)
import CalendarMonthOutlined from '@mui/icons-material/CalendarMonthOutlined';
const PickerIcon = (props) => <CalendarMonthOutlined {...props} fontSize="small" sx={{ color: 'action.active' }} />;

components: {
  MuiDatePicker: { defaultProps: { format: 'DD.MM.YYYY', slots: { openPickerIcon: PickerIcon } } },
  MuiDateTimePicker: { defaultProps: { format: 'DD.MM.YYYY HH:mm', ampm: false, slots: { openPickerIcon: PickerIcon } } },
}

<LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="en-gb">
  <DateTimePicker label="Valid from" value={from} onChange={setFrom} slotProps={{ textField: { size: 'small', required: true } }} />
</LocalizationProvider>

// Wrong: filled black icon, seconds, browser field
<DateTimePicker label="Valid from" format="DD.MM.YYYY HH:mm:ss" slots={{ openPickerIcon: EventIcon }} />
<TextField type="datetime-local" label="Valid from" />
```

## Check before PR

- [ ] `DatePicker` / `DateTimePicker`, no `type="date"` or `type="datetime-local"` (DTP-01)
- [ ] Calendar icon outlined, 20px, `action.active`, set in the theme (DTP-02)
- [ ] `DD.MM.YYYY` or `DD.MM.YYYY HH:mm`; seconds only when the domain needs them (DTP-03)
- [ ] Same height and border as the fields next to it (DTP-04)
- [ ] Calendar starts on Monday (DTP-05)

---

<!-- file: styleguide/components/charts.md -->

# Charts (MUI X Charts)

Principle: every chart uses the same series colours from the theme, so a colour means the same kind of thing across pages.

| ID | Rule | Status |
|---|---|---|
| CHT-01 | Series colours come from the IS Suite chart palette in the theme (`MuiChartsDataProvider.defaultProps.colors` in `theme/theme.ts`, values in `tokens.json` → `chart.palette`). The same eight colours in light and dark mode, in this order. Do not set `colors` on a chart or `color` on a series with your own hex values. | Adopted |
| CHT-02 | When each series has its own chart (one chart per sensor or measure), give series number *i* palette colour number *i*, so the charts on one page are told apart. Take the colour from the palette (`theme.components.MuiChartsDataProvider.defaultProps.colors[i]`), never a new hex value. | Adopted |
| CHT-03 | Status and thresholds (OK, warning, error) use the semantic theme colours (`success.main`, `warning.main`, `error.main`), not the series palette. | Proposed |

```jsx
// Right: colours from the theme
<LineChart series={[{ data, label: 'AE Down' }]} xAxis={[{ data: times, scaleType: 'time' }]} height={400} />

// Right: one chart per series, colour i from the palette (CHT-02)
const palette = useTheme().components.MuiChartsDataProvider.defaultProps.colors;
<LineChart series={[{ data, label, color: palette[i % palette.length] }]} />

// Wrong: own colours
<LineChart colors={['#3355ff', '#ff9900']} series={series} />
```

## Check before PR

- [ ] No `colors` prop and no hex `color` on series; colours come from the theme palette
- [ ] One chart per series: colour *i* from the palette
- [ ] Status colours use `success`, `warning`, `error`

---

<!-- file: styleguide/components/side-panel.md -->

# Side panel with icon bar

Principle: supporting panels (search parameters, details, status) sit behind a vertical icon bar at the left, so the user opens one when needed and gives the rest of the width to the work area.

Also called an activity bar. It is built from standard MUI parts: vertical `Tabs` with icon-only `Tab`s, and the panel in a horizontal `Collapse`. MUI's closest ready-made example is the "mini variant drawer"; use the pattern below instead, inside the page, not as an app-level `Drawer`.

| ID | Rule | Status |
|---|---|---|
| SPN-01 | Use it when a full-height work area (table, chart) needs a few supporting panels that the user switches between: search parameters, details of the selected object, status. Not for navigation between pages (use the top menu) or for one panel only (use a card). | Adopted |
| SPN-02 | Icon bar: `<Tabs orientation="vertical">` at the left inside the panel card, one `<Tab icon={...} aria-label="...">` per panel, no text. Every icon has a `Tooltip` with the panel name, `placement="right"`. Width 56px, each tab 48px high. The selected tab uses the standard tab colour and indicator. | Adopted |
| SPN-03 | Clicking an icon opens its panel. Clicking the active icon closes the panel; then only the icon bar is left and the work area takes the width. One panel at a time. | Adopted |
| SPN-04 | The panel opens with `<Collapse orientation="horizontal">`, width `20rem`. It has the same height as the work area next to it (DG-03) and scrolls on its own. | Adopted |
| SPN-05 | A panel behind the icon bar that shows information has a header: title `variant="h4"` (TYP-06, with status icons after it when relevant), a `Divider`, then the content with `p: 2`. The divider is always there, whatever the content. A search panel has no header; its fields start at the top. Cards on the page have the same divider (CRD-13). | Adopted |
| SPN-06 | The first panel (usually the search parameters) is open when the page loads. | Adopted |
| SPN-07 | At most five icons. Use well-known icons (`Search`, `OutlinedFlag`) or one capital letter for a domain object ("M" for metering point) when no icon fits. | Proposed |

```jsx
function SidePanel({ items, value, onChange }) {
  const active = items.find((i) => i.value === value);
  return (
    <Box component="aside" sx={{ ...cardSx, display: 'flex', flex: 'none', overflow: 'hidden' }}>
      <Tabs orientation="vertical" value={active ? value : false} onChange={(e, v) => onChange(v)}
        sx={{ borderRight: 1, borderColor: 'divider', minWidth: 56, '& .MuiTab-root': { minWidth: 56, minHeight: 48 } }}>
        {items.map((i) => (
          <Tab key={i.value} value={i.value} aria-label={i.label}
            onClick={() => i.value === value && onChange(null)} // SPN-03: active icon closes
            icon={<Tooltip title={i.label} placement="right"><span>{i.icon}</span></Tooltip>} />
        ))}
      </Tabs>
      <Collapse orientation="horizontal" in={!!active} unmountOnExit>
        <Box role="tabpanel" sx={{ width: '20rem', height: '100%' }}>{active?.content}</Box>
      </Collapse>
    </Box>
  );
}
```

Wrong: a row of `IconButton`s with your own selected background, a panel that is always open, or a separate `Drawer` that covers the work area.

## Check before PR

- [ ] Vertical `Tabs` with icon-only tabs, each with a right-hand `Tooltip` and `aria-label`
- [ ] Clicking the active icon closes the panel; the work area then takes the width
- [ ] Panel in a horizontal `Collapse`, `20rem` wide, as high as the work area, scrolls on its own
- [ ] An information panel has `h4` title, `Divider`, content `p: 2` (SPN-05)
- [ ] The first panel is open on load
- [ ] Panel card and work area are `gap: 2` apart, like other cards (SPC-04)

---

<!-- file: styleguide/components/data-grid.md -->

# Tables (MUI X DataGrid)

Principle: the table is the workspace on list pages. It fills the height, the columns fit their content, and the tools are the ones MUI provides.

Applies to `DataGridPremium` from `@mui/x-data-grid-premium`: IS Suite has an MUI X Premium licence, as in production. In a mockup without a licence key the Premium grid shows a watermark; that is fine. Small, fixed listings (under 10 rows, no sorting) can use `<Table size="small">`.

| ID | Rule | Status |
|---|---|---|
| DG-01 | `density="compact"`. There is no density button in the toolbar: all tables use compact. | Adopted |
| DG-02 | **Readability first: columns sit together at the left.** Every column has a fixed `width` that fits its content, and spare space on a wide screen stays empty to the right of the last column. Never stretch a column just to fill the table: a wide gap makes it hard to follow a row. Exception, use judgement: one column whose text really is long (description, comment, reason) may have `flex: 1`, with a `minWidth` and a `maxWidth` close to the longest normal text. | Adopted |
| DG-03 | The table fills the window height down to the bottom (at least 320px) and the page itself does not scroll. Use the shared `useFillHeight` hook. | Adopted |
| DG-04 | The footer depends on data volume and query cost, decided by the developer per table. **Small or cheap data:** show all rows, no pagination; the footer shows only the count on the right: "78 users", with a filter "2 of 78 users" (`CountFooter`). **Large data** (thousands or millions of hits) **or expensive queries:** MUI pagination with "Rows per page", server-side (`paginationMode="server"`, `rowCount`). Rule of thumb in mockups: under 100 rows, show all; over 100, paginate. | Adopted |
| DG-05 | Use the built-in column menu (⋮ in the column header) and filter panel. No custom filter fields above the table. Search is the toolbar's quick filter (DG-15). | Adopted |
| DG-06 | A DataGrid in a card has no border of its own: the card is the frame (`gridInCardSx`). | Adopted |
| DG-07 | A list page has no page title (`h1`) and no card title when the breadcrumbs and/or tabs already name the list; the toolbar is the top of the card. When a title is needed (several tables on one page): `<Typography variant="h4">` above the toolbar. | Adopted |
| DG-08 | Empty cells: `–` in `text.secondary` (EMP-01). | Adopted |
| DG-09 | An empty table and an empty search each have their own specific text via `localeText` (see [states](states.md)). | Adopted |
| DG-10 | Loading: `loading` on the DataGrid with `slotProps={{ loadingOverlay: { variant: 'skeleton', noRowsVariant: 'skeleton' } }}`. | Proposed (source: WIP draft) |
| DG-11 | Clicking a row opens details (drawer or page). `disableRowSelectionOnClick`. Checkboxes only when there are bulk actions. | Adopted |
| DG-12 | Actions per row: one visible icon button or one ⋮ menu in the last column. Never more than one icon button. | Proposed |
| DG-13 | Numbers are right-aligned (`type: 'number'`), dates formatted `dd.MM.yyyy`. Relative time ("3 days ago") only for the last two weeks, with the exact date in a tooltip. | Adopted |
| DG-14 | Long text does not wrap: one line with an ellipsis and the full text in `title`. | Adopted |
| DG-15 | **Toolbar inside the table card**, above the column headers (`showToolbar` + `slots={{ toolbar }}`). Left: optional quick filters as a `ToggleButtonGroup size="small"` with counts ("My cases 15"). Right, in this order: the list's main action as a text button with a plus (`<Button color="inherit" startIcon={<Add />} sx={{ color: 'text.primary' }}>New case</Button>`), then the standard icon buttons Refresh (when the data can change while the page is open), Columns, Filters, Export, Search, then ⋮ for other actions (BTN-07). Action buttons (text buttons such as the add action or a link like "Import errors" with a fitting icon) always sit to the left of the standard icons, never after them. They are neutral text buttons (`color="inherit"`, text in `text.primary`, grey hover background), never blue (`color="primary"`) or contained. Every icon button has a tooltip. In a table that is edited in place, the edit actions go at the left instead (DG-22). As in production (Case Management). | Adopted |
| DG-16 | Search is the toolbar's quick filter: a search icon that expands into a field (`QuickFilter`). No search field and no primary button above or outside the table. The add action in the toolbar is a text button, not `contained` (exception to BTN-01 for list pages). | Adopted |
| DG-17 | Important tables (work lists, large data sets) let the user save their own layout: which columns are shown, their order and width. The toolbar's ⋮ (last, at the far right) has **Save layout** and **Reset layout**, in that order. In these tables the user can move columns by drag and drop in the header (column reordering on, never `disableColumnReorder`), so they can choose the order they save, e.g. ID before name. This needs DataGridPro/Premium; the free `DataGrid` cannot reorder columns. Reset goes back to the table's default layout. Small tables and tables in drawers have no saved layout. As in production. | Adopted |
| DG-18 | **Variants of the same list are a segmented quick filter, not tabs.** When the choices show the same kind of rows from the same source (Ongoing / FASIT, My cases / All), put them as a `ToggleButtonGroup size="small" exclusive` at the left of the toolbar (DG-15), styled as segments: a thin frame around the group, normal case text, the selected segment raised (`segmentedSx` below). Size small: text `body2`, the same size as the cells, and the group about as high as the toolbar icon buttons (32px). Columns and the toolbar action may change with the choice. The choice is kept in the URL. Counts in the segments only when they are small and cheap to get; the footer already shows the count. Tabs are for different content (TAB-09). As in production (Case Management). | Adopted |
| DG-33 | **Two segmented quick filters: whose first, then status.** The first decides whose data or which data the list covers (Mine / All). The second divides that selection (Needs a look / Monitored / Ended). Read from left to right, it is a sentence: "Mine that need a look". Counts in the second follow the first: Mine shows 3, All shows 4. | Adopted |
| DG-19 | **Each variant loads once.** With a segmented quick filter (DG-18), each variant fetches its data the first time it is shown, with skeleton rows while it loads (DG-10), and is then kept in memory for the page visit. Switching back is instant, with no new fetch and no skeleton, and the variant keeps its own search, filter, sorting and page. Refresh (the toolbar's first icon, DG-15) loads the current variant again. This matters for slow sources (external systems). | Adopted |
| DG-20 | **Fill the height again whenever the layout above or below changes.** Measuring once on mount (or only on window resize) is not enough: the top menu, breadcrumbs, tabs, web fonts and lazy components load after the page, so a reload with a deep link measures too early and leaves empty space below the table. Measure again when anything on the page changes size (a `ResizeObserver` on `document.body` and on the table's box), on `resize`, on `load` and when `document.fonts.ready` resolves. Subtract what really lies below the table (card frame, padding, footer links) from the layout, so the page never gets a scrollbar, and keep at least the gap token below. Hide the measuring in one shared hook (`useFillHeight`); pages do not write their own. | Adopted |
| DG-21 | When the footer shows when the data was loaded, it follows CRD-26: Refresh icon button with tooltip at the left, then "Updated DD.MM.YYYY HH:mm" (`body2`, `text.secondary`); the count or pagination stays on the right (DG-04). | Adopted |
| DG-22 | **Edit actions at the left, view tools at the right.** In a table whose values are edited in place (edit mode, cell editing), the actions that change data (Edit, Save, Undo, and bulk fixes such as removing a flag) sit at the left of the toolbar, right above the first columns, in a fixed order with Edit first. When users must refresh as part of editing (not everything updates by itself), Refresh may come first in this group, as an exception to DG-21/CRD-26. The view tools (Refresh, Columns, Filters, Export, Search, ⋮) stay at the right (DG-15). On wide screens the user then does not travel to the far right edge for every change. An action that only shows in edit mode keeps its place when hidden (`visibility: hidden`), so Edit and Save never move. Short help text for edit mode goes after the actions and is cut with an ellipsis. The toolbar itself stays above the table. | Adopted |
| DG-23 | **Active filters show a dot on the Filters button.** When one or more filters are set in the filter panel, the Filters icon in the toolbar carries a small blue dot: `<Badge color="primary" variant="dot">` around the icon, driven by `filterCount` from `FilterPanelTrigger` (`render={(props, state) => …}`), as in the MUI X toolbar. With no filter set the icon is neutral, with no dot. The dot shows that rows are hidden even when the filter panel is closed. Quick filter search (DG-16) and segmented quick filters (DG-18) do not count. Tooltip "Filters". GUI/UX team decision. | Adopted |
| DG-24 | **Several filters at once is the standard.** Every DataGrid uses the built-in filter panel with multiple filters (MUI X Premium): "Add filter" and "Remove all" are always there, and the user chooses And/Or between the rows. Do not turn it off per table (`disableMultipleColumnsFiltering`) and do not build a one-filter panel of your own, so the panel is the same in every table. With server-side filtering the API must accept the whole filter model (several items and the And/Or operator). The Filters dot (DG-23) shows while at least one filter is set. GUI/UX team decision. | Adopted |
| DG-25 | **Export is an icon button with a small menu.** The Export icon (`FileDownload`, tooltip "Export") sits in its place in the toolbar between Filters and Search (DG-15) and opens a menu with **Download as CSV** and **Download as Excel** (`ExportCsv`, `ExportExcel` from MUI X Premium, each as a `MenuItem`). It exports the rows as filtered and sorted. Export is never in ⋮ and never a text button. Other output that is not the table itself (account statement, report, letter) stays in ⋮. As in production (Case Management). GUI/UX team decision. | Adopted |
| DG-26 | **Essential columns cannot be hidden.** The column that opens the row (the link to the case, customer or item) and the column that identifies the row have `hideable: false`, so the Columns panel cannot remove them and the user cannot lock themselves out. They can still be moved and resized (DG-17). GUI/UX team decision. | Adopted |
| DG-27 | **Sort only where it makes sense, with a default sort per table.** Columns where sorting means nothing (icons, actions, free-text notes) have `sortable: false`. Every table sets its default sort in `initialState.sorting` (e.g. newest first), so the first view has a clear order. With pagination the sort covers the whole data set, never just the current page: with server-side pagination, sort on the server too (`sortingMode="server"`). GUI/UX team guidelines. | Adopted |
| DG-28 | **Keep the column menu to what the table supports.** Filter only where it makes sense (`filterable: false` elsewhere, like `sortable`, DG-27). Aggregation only on number columns (`aggregable: false` on the rest, or `disableAggregation` when the table has no totals). Row grouping only where the table explicitly supports it (otherwise `disableRowGrouping`); pivoting off (`disablePivoting`) unless supported. Column pinning only where it clearly helps, such as keeping the name visible in a wide table (otherwise `disableColumnPinning`). Hiding essential columns: DG-26. GUI/UX team guidelines. | Adopted |
| DG-29 | **No results offers the way back.** When a search or filter leaves no rows, the overlay says why and has one text button that undoes it: search: "No results for “term”." with **Clear search**; filters: "No results with the current filters." with **Reset filters**; both: "No results for “term” with the current filters." with **Clear search and filters**. Use `slots.noResultsOverlay`. A table that is empty without search or filter uses `noRowsLabel` (STA-01, STA-02). GUI/UX team guidelines. | Adopted |
| DG-30 | **Selected rows and their count are always visible.** When rows can be selected (checkboxes for bulk actions, DG-11), selected rows keep the selected row style and the footer shows the count at the left: "3 selected" (the built-in footer does this; a custom footer adds it, never `hideFooterSelectedRowCount`). The bulk actions in the toolbar act on exactly that selection. GUI/UX team guidelines. | Adopted |
| DG-31 | **Text in the toolbar lines up with the column text below.** A title or result text at the left of the toolbar ("Results for «term»") starts at the same x as the text in the first column. The toolbar has a smaller inner padding than the cells, so give the text `pl: 0.5` (toolbar padding + 0.5 = cell padding). Buttons and segmented quick filters (DG-18) keep their own frame and get no extra padding. GUI/UX team decision. | Adopted |
| DG-32 | **Expand is always a chevron.** Every row that opens to show more below it uses the same icons: `ChevronRight` when closed, `ExpandMore` when open, `fontSize="small"`. This applies to tree data (child rows) and to the detail panel (`slots={{ detailPanelExpandIcon: ChevronRight, detailPanelCollapseIcon: ExpandMore }}`), so users never see MUI's plus and minus. To the user both mean the same: show more under this row. GUI/UX team decision. | Adopted |

```jsx
// Segmented quick filter (DG-18)
const segmentedSx = {
  border: 1, borderColor: 'divider', borderRadius: 2, p: 0.375, gap: 0.25,
  '& .MuiToggleButtonGroup-grouped': { border: 0, borderRadius: 1.5, textTransform: 'none', typography: 'body2', px: 1.25, py: 0.25, color: 'text.secondary' },
  '& .MuiToggleButtonGroup-grouped.Mui-selected': { bgcolor: 'action.selected', color: 'text.primary', boxShadow: 1 },
};

// Two quick filters (DG-33), example from a monitoring list
// Right: whose first, then status. The counts are for Mine
//   [ Mine | All ]  [ Needs a look 3 | Monitored 5 | Ended ]
// Wrong: status first, so it is unclear whose points the counts cover
//   [ Needs a look 3 | Monitored 5 | Ended ]  [ Mine | All ]

// Right: toolbar inside the card (DG-15, DG-16, DG-17)
import {
  DataGridPremium as DataGrid, Toolbar, ToolbarButton, ColumnsPanelTrigger, FilterPanelTrigger, ExportCsv, ExportExcel,
  QuickFilter, QuickFilterTrigger, QuickFilterControl, useGridApiContext,
} from '@mui/x-data-grid-premium';

function GridToolbar({ view, onView, onAdd, onRefresh }) {
  const apiRef = useGridApiContext();
  const [moreEl, setMoreEl] = useState(null); // ⋮ with Save layout / Reset layout (DG-17)
  const [exportEl, setExportEl] = useState(null); // Export menu: CSV / Excel (DG-25)
  // Saved per user; columns, order and widths come from apiRef.current.exportState()
  const saveLayout = () => { saveUserLayout(apiRef.current.exportState().columns); setMoreEl(null); };
  const resetLayout = () => { clearUserLayout(); apiRef.current.restoreState(defaultState); setMoreEl(null); };
  return (
    <Toolbar>
      <ToggleButtonGroup size="small" exclusive value={view} onChange={(e, v) => v && onView(v)} sx={segmentedSx}>
        <ToggleButton value="mine">My cases <Chip size="small" label={15} sx={{ ml: 1 }} /></ToggleButton>
        <ToggleButton value="all">All</ToggleButton>
      </ToggleButtonGroup>
      <Box sx={{ flex: 1 }} />
      <Button color="inherit" startIcon={<Add />} onClick={onAdd} sx={{ color: 'text.primary' }}>New case</Button>
      <Tooltip title="Refresh"><ToolbarButton onClick={onRefresh}><Refresh fontSize="small" /></ToolbarButton></Tooltip>
      <Tooltip title="Columns"><ColumnsPanelTrigger render={<ToolbarButton />}><ViewColumn fontSize="small" /></ColumnsPanelTrigger></Tooltip>
      <Tooltip title="Filters">
        <FilterPanelTrigger render={(props, state) => (
          <ToolbarButton {...props}>
            {/* Blue dot while a filter is active (DG-23) */}
            <Badge color="primary" variant="dot" invisible={state.filterCount === 0}><FilterList fontSize="small" /></Badge>
          </ToolbarButton>
        )} />
      </Tooltip>
      {/* Export: icon button with CSV / Excel (DG-25) */}
      <Tooltip title="Export"><ToolbarButton aria-label="Export" onClick={(e) => setExportEl(e.currentTarget)}><FileDownload fontSize="small" /></ToolbarButton></Tooltip>
      <Menu anchorEl={exportEl} open={!!exportEl} onClose={() => setExportEl(null)}>
        <ExportCsv render={<MenuItem />} onClick={() => setExportEl(null)}>Download as CSV</ExportCsv>
        <ExportExcel render={<MenuItem />} onClick={() => setExportEl(null)}>Download as Excel</ExportExcel>
      </Menu>
      <QuickFilter>
        <QuickFilterTrigger render={<ToolbarButton aria-label="Search" />}><Search fontSize="small" /></QuickFilterTrigger>
        <QuickFilterControl placeholder="Search" />
      </QuickFilter>
      <Tooltip title="More actions"><ToolbarButton aria-label="More actions" onClick={(e) => setMoreEl(e.currentTarget)}><MoreVert fontSize="small" /></ToolbarButton></Tooltip>
      <Menu anchorEl={moreEl} open={!!moreEl} onClose={() => setMoreEl(null)}>
        <MenuItem onClick={saveLayout}>Save layout</MenuItem>
        <MenuItem onClick={resetLayout}>Reset layout</MenuItem>
      </Menu>
    </Toolbar>
  );
}

<Box sx={cardSx}>
  <Box ref={ref} sx={{ height }}>
    <DataGrid
      rows={rows}
      columns={[
        { field: 'id', headerName: 'Case', width: 110, hideable: false }, // opens the case: cannot be hidden (DG-26)
        { field: 'title', headerName: 'Title', width: 280 },
        { field: 'team', headerName: 'Team', width: 160, renderCell: ({ value }) => value || <Dash /> },
      ]}
      showToolbar
      slots={{ toolbar: GridToolbar }}
      slotProps={{ toolbar: { view, onView: setView, onAdd: openNewCase } }}
      density="compact"
      disableRowSelectionOnClick
      localeText={{ noRowsLabel: 'No cases yet.', noResultsOverlayLabel: 'No cases match the search.' }}
      sx={gridInCardSx}
    />
  </Box>
</Box>

// Right: table edited in place: edit actions left, view tools right (DG-22)
<Toolbar>
  <Tooltip title="Edit"><ToolbarButton aria-pressed={editing} onClick={onEdit}><Edit fontSize="small" /></ToolbarButton></Tooltip>
  <Tooltip title="Save changes"><span><ToolbarButton disabled={!changed} onClick={onSave}><Save fontSize="small" /></ToolbarButton></span></Tooltip>
  <Box component="span" sx={{ display: 'contents', '& > span': { visibility: editing ? 'visible' : 'hidden' } }}>
    <Tooltip title="Undo"><span><ToolbarButton disabled={!canUndo} onClick={onUndo}><Undo fontSize="small" /></ToolbarButton></span></Tooltip>
  </Box>
  <Box sx={{ flex: 1 }} />
  {/* Columns, Filters, Export, Search, ⋮ as in the list toolbar above */}
</Toolbar>

// Wrong: Edit, Save and Undo at the far right, next to the view tools (far from the data on wide screens)
<Toolbar>
  <Box sx={{ flex: 1 }} />
  <ToolbarButton onClick={onUndo}><Undo fontSize="small" /></ToolbarButton>
  <ToolbarButton onClick={onEdit}><Edit fontSize="small" /></ToolbarButton>
  <ToolbarButton onClick={onSave}><Save fontSize="small" /></ToolbarButton>
  {/* Columns, Filters, Export, Search, ⋮ */}
</Toolbar>

// Right: large data set, server-side pagination (DG-04)
<DataGrid
  rows={page.rows}
  rowCount={page.total}
  paginationMode="server"
  paginationModel={paginationModel}
  onPaginationModelChange={setPaginationModel}
  pageSizeOptions={[25, 50, 100]}
  …
/>

// Wrong: title, search field and contained button outside the table, stretched columns, pagination options, custom styling
<Typography variant="h4">Active cases</Typography>
<Stack direction="row" justifyContent="space-between">
  <TextField placeholder="Search" />
  <Button variant="contained">New case</Button>
</Stack>
<DataGrid
  rows={rows}
  columns={columns.map((c) => ({ ...c, flex: 1 }))}  // stretches everything
  pageSizeOptions={[10, 25, 50]}                      // pagination on 15 rows (DG-04)
  sx={{ border: '1px solid #ddd', fontSize: 13 }}     // hex and fontSize
/>
```

```jsx
// Right (DG-02): fixed widths, spare space ends up to the right of the last column
{ field: 'address', headerName: 'Address', width: 230 }
// Right: the text really is long, so it may grow, but only as far as it needs
{ field: 'description', headerName: 'Description', flex: 1, minWidth: 260, maxWidth: 560 }

// Wrong: a short text takes all spare space, and the next column ends up far away
{ field: 'address', headerName: 'Address', flex: 1, minWidth: 220 }
```

```jsx
// Fill height (DG-03, DG-20): one shared hook, the page only passes the box around the grid
function spaceBelow(el) { // margin, padding and borders of the parents + siblings below, up to <body>
  const px = (v) => parseFloat(v) || 0;
  let below = px(getComputedStyle(el).marginBottom);
  for (let child = el, p = el.parentElement; p && p !== document.documentElement; child = p, p = p.parentElement) {
    const bottom = child.getBoundingClientRect().bottom;
    for (let s = child.nextElementSibling; s; s = s.nextElementSibling) {
      const cs = getComputedStyle(s), r = s.getBoundingClientRect();
      if (cs.display !== 'none' && !['absolute', 'fixed'].includes(cs.position) && r.height && r.top >= bottom - 1)
        below += r.height + px(cs.marginTop) + px(cs.marginBottom);
    }
    const ps = getComputedStyle(p);
    below += px(ps.paddingBottom) + px(ps.borderBottomWidth) + px(ps.marginBottom);
    if (p === document.body) break;
  }
  return below;
}

export function useFillHeight(ref, { gap = 24, min = 320, enabled = true } = {}) {
  const [height, setHeight] = useState(null);
  useLayoutEffect(() => {
    if (!enabled) return undefined;
    let frame = 0;
    const fit = () => {
      frame = 0;
      const el = ref.current;
      if (!el || el.offsetParent === null) return; // hidden tab: wait
      const top = Math.ceil(el.getBoundingClientRect().top + window.scrollY);
      setHeight(Math.max(min, Math.floor(document.documentElement.clientHeight - top - Math.ceil(Math.max(gap, spaceBelow(el))))));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(fit); };
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    if (ref.current) ro.observe(ref.current);
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule);
    document.fonts?.ready.then(schedule);
    fit();
    return () => { ro.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('resize', schedule); window.removeEventListener('load', schedule); };
  }, [enabled, gap, min]);
  return height;
}

// Right
const ref = useRef(null);
const height = useFillHeight(ref);
<Box ref={ref} sx={{ height: height ?? 480, boxSizing: 'border-box' }}><DataGrid ... /></Box>

// Wrong: measured once, too early on a reload with a deep link
useEffect(() => setHeight(window.innerHeight - ref.current.getBoundingClientRect().top), []);
```

```jsx
// Right: detail panel with the same chevron as tree data (DG-32)
<DataGridPremium
  getDetailPanelContent={({ row }) => <Detail row={row} />}
  getDetailPanelHeight={() => 'auto'}
  slots={{ detailPanelExpandIcon: ChevronRight, detailPanelCollapseIcon: ExpandMore }}
/>

// Wrong: MUI's default plus and minus next to tree data with chevrons
<DataGridPremium getDetailPanelContent={({ row }) => <Detail row={row} />} />
```

## Check before PR

- [ ] `density="compact"`; small data: all rows and the count in the footer; large data: server-side pagination
- [ ] Toolbar inside the card: quick filters left; add action (neutral text button with +, not blue) left of Columns, Filters, Export, Search, ⋮ on the right
- [ ] Table edited in place: Edit, Save, Undo at the left; view tools at the right; nothing moves when edit mode turns on (DG-22)
- [ ] Important tables: ⋮ has Save layout and Reset layout (DG-17)
- [ ] Tables with a saved layout let the user move columns by drag and drop (DG-17)
- [ ] The column that opens or identifies the row has `hideable: false` (DG-26)
- [ ] Meaningless columns have `sortable: false`; the table has a default sort; paginated sorting covers all data (DG-27)
- [ ] Column menu shows only what the table supports: filter, aggregation (numbers only), grouping, pivoting, pinning (DG-28)
- [ ] No results from search/filters has a Clear search / Reset filters button (DG-29)
- [ ] With selectable rows the selected count shows in the footer (DG-30)
- [ ] Toolbar title or result text lines up with the first column's text (`pl: 0.5`, DG-31)
- [ ] Rows that expand (tree data or detail panel) show a chevron, not plus/minus (DG-32)
- [ ] With a filter set, the Filters icon shows a blue dot; with none, no dot (DG-23)
- [ ] Filter panel allows several filters (Add filter, Remove all, And/Or), not turned off per table (DG-24)
- [ ] Export is the Export icon in the toolbar with Download as CSV / Download as Excel, not an item in ⋮ (DG-25)
- [ ] Variants of the same list are a segmented quick filter in the toolbar, not tabs (DG-18)
- [ ] Two quick filters: whose data first, then status, and the counts follow the first (DG-33)
- [ ] Each variant loads once with skeleton rows, is kept when switching, and Refresh reloads it (DG-19)
- [ ] No search field, primary button or redundant title above the table
- [ ] Columns sit together at the left on a wide screen; `flex` only on one long text column, with a `maxWidth` (DG-02)
- [ ] `noRowsLabel` and `noResultsOverlayLabel` are set and specific
- [ ] Empty cells show `–`
- [ ] Full-page table uses the shared `useFillHeight`; reload with a deep link and a late top menu leaves no empty space and no page scrollbar (DG-03, DG-20)

---

<!-- file: styleguide/components/card.md -->

# Card (Card / MainCard)

Principle: a card groups content that belongs together under one title. The card is the frame; the content needs no frame of its own.

In production the component is `MainCard` (`components/MainCard.tsx`, built on MUI `Card` + `CardHeader` + `CardContent`). Without MainCard: `cardSx` from [`theme/theme.ts`](../../theme/theme.ts).

## When

| ID | Rule | Status |
|---|---|---|
| CRD-01 | Use cards to split a detail page or a dashboard into distinct parts (Overview, Registers, Contact). | Adopted |
| CRD-02 | No card around the page's whole content when there is only one part. A list page with one table has one card around the table, not cards in cards. | Proposed |
| CRD-03 | Never a card inside a card. If a card needs sub-parts: `h5` headings or a `Divider` inside the card. | Adopted |

## Look

| ID | Rule | Status |
|---|---|---|
| CRD-10 | Border `1px solid divider`, radius 4px. Light mode: white, no shadow (`border: true, boxShadow: false` on MainCard). | Adopted |
| CRD-17 | Dark mode: the card is a lighter surface than the page. `background.card` (#1e1e1e, MUI elevation 1) on the page's `background.default` (#121212), plus shadow `z1`. MainCard does this itself in dark mode; `cardSx` does the same. A DataGrid in the card is transparent (DG-06) so it shows the card surface. Never `background.paper` as card colour: in dark mode it equals the page. | Adopted (production) |
| CRD-11 | Title at the top left with `variant="h4"` (16px / 500) and the right `component` for the level. | Proposed for production* |
| CRD-12 | Inner padding `p: 2` (16px) in header and content. | Proposed* |
| CRD-13 | A card with a title always has a `Divider` between header and content, whatever the content (fields, text, table or list), so all cards on a page look the same. The content then starts with `p: 2` below the line, or runs edge to edge when it is a table or list (CRD-16). Same as panels behind a side panel icon bar (SPN-05). | Adopted |
| CRD-18 | The header keeps the same height whether or not it has an action or status chip on the right, so the content does not move when one appears. | Proposed |
| CRD-14 | Cards in the same row have equal height (`height: '100%'` in the grid cell). | Proposed |
| CRD-15 | Spacing between cards `gap: 2` (16px) (SPC-04). | Adopted |
| CRD-16 | A table in a card has no border of its own (DG-06). The content runs edge to edge: `content={false}` on MainCard. | Adopted |

\* Production `MainCard` currently uses `variant="h6"` (20px on the production scale) and `p: 2.5` (20px). 20px is outside the spacing scale (SPC-07) and h6 is a different size from the card title in the typography scale (TYP-06). Both must be settled with the team before `MainCard` is changed.

## Actions in the card

| ID | Rule | Status |
|---|---|---|
| CRD-20 | Actions for the whole card sit on the right of the header (`secondary` on MainCard, `action` on CardHeader). | Adopted |
| CRD-21 | At most one visible action in the header (text button or icon button). More actions: one ⋮ menu ([menus](menus.md)). | Proposed |
| CRD-22 | No `variant="contained"` in the card header. The card's actions are secondary to the page's. | Proposed |
| CRD-23 | The whole card is not clickable. Navigation happens with a link or button in the card. | Proposed |
| CRD-24 | **One segmented control everywhere.** When a card switches between variants of its content (My cases / My teams on a dashboard card), use the same segmented quick filter as the DataGrid toolbar (DG-18): `ToggleButtonGroup size="small" exclusive` with `segmentedSx`, neutral grey selected segment, no brand colour. It sits on the right of the header and counts as the header's one action (CRD-21). Never tabs or brand-coloured pill buttons for this. | Adopted |
| CRD-25 | **Open in new tab** only on cards whose content has its own full page (e.g. a worklist or a list of rejected measurements). A quiet `IconButton size="small"` with `OpenInNewOutlined` on the right of the header, aligned with the title: no border, `action.active` icon colour, background only on hover. `aria-label` names the target, tooltip "Open in new tab". Not on cards without a page of their own. When the card also switches variants, the open button is the header's one action (CRD-21) and the segmented control (CRD-24) sits at the top of the content. | Adopted |
| CRD-26 | **Last updated and refresh** in the footer of a card or table, when the data can change while the page is open: at the left, a quiet `IconButton size="small"` with `Refresh` (tooltip and `aria-label` "Refresh", BTN-06), then "Updated DD.MM.YYYY HH:mm" in `body2`, `text.secondary`, without seconds. Never a blue text button "Refresh" or a separate "Last updated" line. A count or pagination stays on the right. Same in a DataGrid footer (DG-21). Exception: in a table edited in place where users refresh as part of editing, Refresh may instead be the first edit action in the toolbar (DG-22), as an icon button with the time in its tooltip ("Refresh · Updated DD.MM.YYYY HH:mm"), and the footer then has no refresh or time. | Adopted |

```jsx
// Right: last updated and refresh in the footer (CRD-26)
<Stack direction="row" alignItems="center" spacing={0.5}>
  <Tooltip title="Refresh">
    <IconButton size="small" aria-label="Refresh" onClick={refresh}><Refresh fontSize="small" /></IconButton>
  </Tooltip>
  <Typography variant="body2" color="text.secondary">Updated 15.12.2026 08:54</Typography>
</Stack>

// Wrong: blue text button on the right, seconds in the time
<Typography variant="body2">Last updated 15.12.2026 08:52:05</Typography>
<Button startIcon={<Refresh />}>Refresh</Button>
```

```jsx
// Right (production)
<MainCard title="Registers" secondary={<Button size="small">Edit</Button>} content={false}>
  <DataGrid … sx={gridInCardSx} />
</MainCard>

// Right (without MainCard, cardSx from theme/theme.ts)
<Box sx={cardSx}>
  <Box sx={{ display: 'flex', alignItems: 'center', p: 2 }}>
    <Typography variant="h4" component="h2" sx={{ flex: 1 }}>Contact</Typography>
    <MoreMenu items={…} />
  </Box>
  <Box sx={{ px: 2, pb: 2 }}>…</Box>
</Box>

// Wrong: shadow, custom title size, card in card, two filled buttons in the header
<Paper elevation={3} sx={{ p: '18px' }}>
  <Typography sx={{ fontSize: 18, fontWeight: 700 }}>Contact</Typography>
  <Button variant="contained">Edit</Button><Button variant="contained">Export</Button>
  <Card>…</Card>
</Paper>
```

## Check before PR

- [ ] Border, no shadow in light mode, no card in card
- [ ] Dark mode: card surface `background.card`, visibly lighter than the page (CRD-17)
- [ ] Title `h4`, actions on the right of the header, at most one visible
- [ ] Divider under the header in every card with a title (CRD-13); header height does not change with or without an action or chip (CRD-18)
- [ ] Variants of the card's content switch with the DG-18 segmented control, not tabs (CRD-24)
- [ ] Open in new tab only where the content has its own page, as a quiet icon button without border (CRD-25)
- [ ] Last updated and refresh as icon button plus "Updated DD.MM.YYYY HH:mm" at the left of the footer (CRD-26)
- [ ] Table in a card without its own border

---

<!-- file: styleguide/components/dialog-drawer.md -->

# Dialog and drawer

Principle: a drawer for viewing, creating and editing without losing the list. A dialog interrupts, so keep it for confirmations and for larger things that take over the task. When in doubt, use a drawer.

## Which one

| ID | Need | Component | Status |
|---|---|---|---|
| DLG-01 | View details of, or edit, an item from a list | `<Drawer anchor="right">` | Adopted |
| DLG-02 | Create something with more than two fields | `<Drawer anchor="right">` | Adopted |
| DLG-03 | Create or edit with one or two fields (give a name, change a start and end time) | `<Drawer anchor="right">`, same as DLG-02, so small and large forms look alike | Proposed (on trial, replaces the earlier dialog rule) |
| DLG-04 | Confirm an action that cannot be undone (Delete) | `<Dialog maxWidth="xs">` | Adopted |
| DLG-05 | Confirmation after an action | `<Snackbar>` ([alert-snackbar](alert-snackbar.md)) | Adopted |
| DLG-06 | An action that can be undone (Remove, Archive) | No dialog. `<Snackbar>` with Undo | Adopted |
| DLG-07 | A process in several steps | Own page or full-width view with `<Stepper>`, not a dialog | Proposed |
| DLG-08 | Open a larger, self-contained object in the middle of another task, where the user should come back to where they were (open a case from inside a customer view) | Large `<Dialog maxWidth="lg" fullWidth>` | Proposed (judgment call: use it when a drawer would be too narrow for the object). See [quick view](../patterns/quick-view.md) (PAT-8) |
| DLG-09 | Confirm an action with large consequences outside the page that the user cannot pull back, even if it is not a Delete: sending values to billing that recalculates and can change invoices, sending to an external party, a bulk change to many items. Only these; ordinary saves and sends get no dialog. The text names the consequence and the scope (how many, which period), and the primary button repeats the verb (DIA-01 to DIA-03), without `color="error"`. | `<Dialog maxWidth="xs">` | Adopted |

## Drawer

| ID | Rule | Status |
|---|---|---|
| DRW-01 | Right side. Width `32rem` for a form, `36rem` for details with tables. `maxWidth: '100vw'`. | Adopted |
| DRW-02 | Header: title `variant="h4"` on the left, close button (`IconButton` with `Close`, `aria-label="Close"`) on the right. | Adopted |
| DRW-03 | Content: `px: 3, pt: 2, pb: 3`, scrolls on its own (`overflowY: 'auto'`). Header and button row stay fixed. | Adopted |
| DRW-04 | Button row at the bottom: right-aligned, `borderTop: 1, borderColor: 'divider'`, `px: 3, py: 1.5`, Cancel then primary (BTN-10). | Adopted |
| DRW-05 | A drawer that only shows (no editing) has no button row. Editing is opened with a text or icon button in the content. | Proposed |
| DRW-06 | Esc and clicking outside close it. If the drawer has unsaved changes, ask first (a DLG-04 dialog: "Discard changes?"). | Proposed |

```jsx
<Drawer anchor="right" open={open} onClose={onClose}
  slotProps={{ paper: { sx: { width: '32rem', maxWidth: '100vw', display: 'flex', flexDirection: 'column' } } }}>
  <Box sx={{ display: 'flex', alignItems: 'center', px: 3, py: 1.5 }}>
    <Typography variant="h4" component="h2" sx={{ flex: 1 }}>Register user</Typography>
    <Tooltip title="Close"><IconButton aria-label="Close" onClick={onClose}><Close /></IconButton></Tooltip>
  </Box>
  <Box component="form" onSubmit={submit} sx={{ px: 3, pt: 2, pb: 3, display: 'flex', flexDirection: 'column', gap: 2, flex: 1, overflowY: 'auto' }}>
    …
  </Box>
  <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, px: 3, py: 1.5, borderTop: 1, borderColor: 'divider' }}>
    <Button onClick={onClose}>Cancel</Button>
    <Button variant="contained" onClick={submit} loading={busy}>Register</Button>
  </Box>
</Drawer>
```

## Dialog

| ID | Rule | Status |
|---|---|---|
| DIA-01 | The title is a question or an action that names the object: "Delete group "Data analysts"?" | Adopted |
| DIA-02 | The text states the consequence in one or two sentences: "12 members lose access. This cannot be undone." | Adopted |
| DIA-03 | The primary button repeats the verb from the title ("Delete"), never "OK"/"Yes". Destructive: `color="error"`. | Adopted |
| DIA-04 | `DialogActions sx={{ px: 3, pb: 2 }}`, Cancel then primary. | Adopted |
| DIA-05 | No dialog on top of a dialog. No dialog just to show details of an item or to edit a few fields (use a drawer, DLG-01, DLG-03). | Adopted |

```jsx
// Right
<Dialog open onClose={onClose} maxWidth="xs" fullWidth>
  <DialogTitle>Delete group "Data analysts"?</DialogTitle>
  <DialogContent><DialogContentText>12 members lose access. This cannot be undone.</DialogContentText></DialogContent>
  <DialogActions sx={{ px: 3, pb: 2 }}>
    <Button onClick={onClose}>Cancel</Button>
    <Button variant="contained" color="error" onClick={confirm}>Delete</Button>
  </DialogActions>
</Dialog>

// Wrong
<DialogTitle>Are you sure?</DialogTitle>
<DialogActions><Button>No</Button><Button>Yes</Button></DialogActions>
```

```jsx
// Right (DLG-09): names the consequence and the scope, the button repeats the verb
<Dialog open onClose={onClose} maxWidth="xs" fullWidth>
  <DialogTitle>Send to billing?</DialogTitle>
  <DialogContent><DialogContentText>New values for 120 metering points go to billing for 01.11.2026 – 30.11.2026. Billing recalculates, and invoices can change.</DialogContentText></DialogContent>
  <DialogActions sx={{ px: 3, pb: 2 }}>
    <Button onClick={onClose}>Cancel</Button>
    <Button variant="contained" onClick={send}>Send</Button>
  </DialogActions>
</Dialog>

// Wrong: a send that changes invoices starts at once, with no confirmation
<Button variant="contained" onClick={send}>Send</Button>
```

## Check before PR

- [ ] Create and edit forms open in a drawer, also with one or two fields
- [ ] No dialog for Remove/Archive (use Undo)
- [ ] Actions with large consequences outside the page (billing, external parties, bulk) are confirmed in a dialog that names the scope (DLG-09)
- [ ] The dialog title names the object; the primary button repeats the verb
- [ ] Drawer: title h4, close button with `aria-label`, fixed button row

---

<!-- file: styleguide/components/alert-snackbar.md -->

# Alert and snackbar

Principle: a message stands where it applies, for as long as it applies. Confirmations disappear on their own; errors that need action stay.

## Which one

| ID | Situation | Component | Status |
|---|---|---|---|
| ALR-01 | Confirmation after an action the user took ("User registered") | `Snackbar` (SNB-01–03) | Adopted |
| ALR-02 | An action that can be undone | `Snackbar` with Undo ([remove-with-undo](../patterns/remove-with-undo.md)) | Adopted |
| ALR-03 | Loading or saving failed | `Alert severity="error"` where the content or form is | Proposed |
| ALR-04 | A state the user needs to know about while working ("This price model is a draft", "Read only: you lack edit access") | `Alert severity="info"` or `"warning"` at the top of the content it applies to | Proposed |
| ALR-05 | An error in one field | `helperText` on the field (FRM-07), not an Alert | Adopted |
| ALR-06 | A system message for the whole solution (outage) | One `Alert` at the top of the page, below the breadcrumbs | Proposed |
| ALR-07 | Confirming something that cannot be undone | Dialog (DLG-04), not an Alert | Adopted |

## Alert

| ID | Rule | Status |
|---|---|---|
| ALR-10 | On the page: the standard variant (`variant="standard"`, light background). Not `filled` or `outlined`. (`filled` is only for the toast, SNB-05.) | Proposed |
| ALR-11 | `severity` follows the meaning: `error` = something failed, `warning` = something may go wrong or is incomplete, `info` = neutral state, `success` = not used in an Alert on the page (use a snackbar). | Proposed |
| ALR-12 | Stands where the error or state applies: at the top of the card, drawer or form. Not floating, not at the bottom of the page. | Proposed |
| ALR-13 | At most one Alert per area. Several errors are collected in one Alert with a list. | Proposed |
| ALR-14 | Text: what happened and what the user can do, in one or two sentences. `AlertTitle` only when the text is more than one sentence. | Proposed |
| ALR-15 | Action in an Alert (`action`): at most one text button ("Try again", "Show details"). | Proposed |
| ALR-16 | An error Alert cannot be closed by the user (no ×); it goes away when the error is fixed. An info Alert may have × if it is not important for the task. | Proposed |
| ALR-17 | The icon is the theme default per `severity`. Do not swap or remove it (CLR-05: colour alone does not carry the meaning). | Adopted |

```jsx
// Right
<Alert severity="error" action={<Button color="inherit" size="small" onClick={retry}>Try again</Button>}>
  Could not load registers. Check your connection and try again.
</Alert>

<Alert severity="info">This price model is a draft. Customers are not affected until it is published.</Alert>

// Wrong
<Alert variant="filled" severity="success">Saved!</Alert>                      // a confirmation belongs in a snackbar
<Alert severity="error" icon={false} sx={{ bgcolor: '#fdd' }}>Error 500</Alert> // no icon, hex, technical text
<Alert severity="error">Email is required</Alert>                                // a field error belongs below the field
```

## Snackbar (toast)

The confirmation is a toast at the top right: a standard MUI `Alert`, `variant="filled"`, inside a `Snackbar`, with theme colours and default icons. No custom styling. In the app it is shown with `notifyLocale` from `packages/core/utils/notify` (notistack; SNB-09, SNB-10). In a mockup, build it directly with `Snackbar` + `Alert`.

| ID | Rule | Status |
|---|---|---|
| SNB-01 | Top right: `anchorOrigin={{ vertical: 'top', horizontal: 'right' }}`. One at a time; a new one replaces the old. | Adopted |
| SNB-02 | Confirmation without an action: `autoHideDuration={2600}`. With Undo: `6000`. | Adopted |
| SNB-03 | The text says what happened, in the past tense: "Anna Berg removed from Data analysts". | Adopted |
| SNB-04 | Errors the user must act on are not shown in a snackbar, but in an `Alert` where the error is. | Proposed |
| SNB-05 | Look: the standard MUI `Alert` with `variant="filled"` inside the `Snackbar`, theme colours, the default icon per `severity` (ALR-17) and a close × (`onClose`). No `sx` styling, no custom borders or icons. Not the dark default `SnackbarContent` (`message=` without a child). In the app, notify renders this Alert (notistack `Components` in the `SnackbarProvider`). | Adopted (GUI/UX team decision) |
| SNB-06 | `severity` follows the outcome: `success` when the action went through, `error` when it failed. Same text rule as SNB-03: "Could not update the case." | Adopted |
| SNB-07 | An error toast does not hide on its own (no `autoHideDuration`); the user closes it with ×. | Proposed |
| SNB-08 | Undo (PAT-4) is a text button in `action`, before the ×. | Proposed |
| SNB-09 | In the app, every toast goes through `packages/core/utils/notify`, which puts it top right. Not `enqueueSnackbar` directly, and not the deprecated `useMutateSnackbar`/`openSnackbar` and `components/@extended/Snackbar` (bottom right, filled). | Adopted (production) |
| SNB-10 | Use `notifyLocale(localeKey, variant, values)`, so the text is translated. `notifyMessage(message, variant)` only for a text that has no locale key. `variant` is `'success'` or `'error'` (SNB-06). | Adopted (production) |

```jsx
// Right, in the app
import { notifyLocale } from 'packages/core/utils/notify';
notifyLocale('case.updated', 'success');                    // "Case updated."
notifyLocale('case.updateFailed', 'error', { id: caseId });

// Wrong, in the app
enqueueSnackbar('Case updated.', { variant: 'success' });   // skips notify: bottom left, not translated
openSnackbar({ message: 'Case updated.', variant: 'alert' }); // deprecated hook
```

```jsx
// Right, in a mockup
<Snackbar open={open} anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
  autoHideDuration={severity === 'error' ? null : 2600}
  onClose={(_e, reason) => reason !== 'clickaway' && setOpen(false)}>
  <Alert variant="filled" severity={severity} onClose={() => setOpen(false)}>{text}</Alert>
</Snackbar>

// Wrong
<Snackbar open={open} message="Case updated." />                              // dark default, bottom left
<Alert severity="success" sx={{ bgcolor: 'background.paper', borderLeft: 4 }}>Saved</Alert> // custom look
```

## Check before PR

- [ ] Confirmations are snackbars, not Alerts
- [ ] In the app, the toast is shown with `notifyLocale` (or `notifyMessage`), not `enqueueSnackbar` or `useMutateSnackbar`
- [ ] Toast is top right, a standard filled `Alert` with default icon and ×, `success` or `error`, no `sx` styling
- [ ] Alert is the `standard` variant, stands where it applies, with the default icon
- [ ] Error text says what the user can do

---

<!-- file: styleguide/components/menus.md -->

# Menus (⋮ and action menus)

Principle: the menu collects rare and secondary actions. What the user does often stays visible outside the menu.

## When

| ID | Rule | Status |
|---|---|---|
| MNU-01 | Use a menu for 2 or more secondary actions on the same object (row, card, page). One action: show it as a button. | Proposed |
| MNU-02 | Save, search and the page's main action are never put in a menu. | Adopted |
| MNU-03 | The menu opens from a ⋮ button: `<IconButton aria-label="More actions"><MoreVert /></IconButton>` with a `Tooltip`. Never `MoreHoriz` (BTN-12). | Adopted |
| MNU-04 | At most two levels: a menu never opens a submenu inside a submenu (BRC-08). In action menus: no submenus at all. | Proposed |

## Content and order

| ID | Rule | Status |
|---|---|---|
| MNU-10 | Menu items are verbs in sentence case, without "…" unless the item opens a dialog or drawer that asks for more ("Rename…"). | Proposed |
| MNU-11 | Order: most common first, then rarer. Destructive items (Delete, Remove) are always last, separated from the rest by a `<Divider />`. | Proposed |
| MNU-12 | Destructive items use the normal text colour, not red. The consequence is explained in the confirmation dialog or with Undo. | Proposed |
| MNU-13 | No icons in menu items (ICN-03). | Proposed |
| MNU-14 | Items that are unavailable right now are shown disabled (`disabled`) when the user can understand why; hidden when the user can never use them (no access). | Proposed |
| MNU-15 | At most 7 items. More: split, or move something to its own page. | Proposed |
| MNU-16 | The menu is anchored to the button (`anchorEl`), opens downwards and right-aligned to the button (`anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}`, `transformOrigin={{ vertical: 'top', horizontal: 'right' }}`). | Proposed |
| MNU-17 | Keyboard: arrow keys move, Enter selects, Esc closes and focus returns to the ⋮ button (MUI does this; do not override). | Adopted (A11Y-04) |

```jsx
// Right
<Tooltip title="More actions">
  <IconButton aria-label="More actions" onClick={(e) => setAnchor(e.currentTarget)}><MoreVert /></IconButton>
</Tooltip>
<Menu anchorEl={anchor} open={!!anchor} onClose={close}
  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} transformOrigin={{ vertical: 'top', horizontal: 'right' }}>
  <MenuItem onClick={rename}>Rename…</MenuItem>
  <MenuItem onClick={exportCsv}>Export CSV</MenuItem>
  <Divider />
  <MenuItem onClick={askDelete}>Delete…</MenuItem>
</Menu>

// Wrong
<IconButton onClick={open}><MoreHoriz /></IconButton>             // horizontal, no name
<Menu …>
  <MenuItem><DeleteIcon /> <span style={{ color: 'red' }}>Delete</span></MenuItem>  // icon, red, first
  <MenuItem>Save</MenuItem>                                         // main action in a menu
  <MenuItem>More ▸</MenuItem>                                       // submenu
</Menu>
```

## Check before PR

- [ ] ⋮ is `MoreVert` with an `aria-label` and a `Tooltip`
- [ ] No main action in the menu
- [ ] Destructive items last, after a `Divider`
- [ ] No icons, no submenus
- [ ] No own `elevation`, shadow or border on the menu: the theme gives it elevation 8 (CLR-08)

---

<!-- file: styleguide/components/accordion.md -->

# Accordion

Principle: an accordion hides secondary content that the user opens now and then; what most users need stays visible.

## Rules

| ID | Rule | Status |
|---|---|---|
| ACC-01 | Use an accordion for secondary content the user opens now and then: advanced settings, extra search criteria, help text, the details of a log entry. Not for content most users need on every visit, not to switch between views of the same thing (tabs, TAB-02), and not as page navigation. | Proposed |
| ACC-02 | Use `<Accordion>`, `<AccordionSummary>` and `<AccordionDetails>` with the theme's defaults: 1px border, `action.hover` background on the summary, chevron at the left that turns down when open. No `elevation`, `expandIcon`, `variant` or `sx` with colours or sizes. As in the production theme. | Proposed |
| ACC-03 | The summary text is `<Typography variant="subtitle2" component="h3">` (level after the card or page title, TYP-04), sentence case (TYP-07). No uppercase, no own font size or weight, no icon in front. | Proposed |
| ACC-04 | Closed by default. Open by default (`defaultExpanded`) only the one section most users need, for example the basic criteria above the advanced ones. | Proposed |
| ACC-05 | Several sections can be open at the same time. Do not close the others when one opens. | Proposed |
| ACC-06 | When the content has a count or a state the user needs to decide whether to open it, show it after the title in `text.secondary` ("Validations · 3 errors"). No other content in the summary. | Proposed |
| ACC-07 | No buttons, links or fields in the summary: the whole summary is the open/close button. Actions go in the details. | Proposed |
| ACC-08 | No accordion inside an accordion. Content that deep gets its own drawer or page. | Proposed |

```jsx
// Right: theme defaults, closed, title as subtitle2, count after the title
<Accordion>
  <AccordionSummary aria-controls="validations-content" id="validations-header">
    <Typography variant="subtitle2" component="h3">Validations</Typography>
    <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>3 errors</Typography>
  </AccordionSummary>
  <AccordionDetails id="validations-content">…</AccordionDetails>
</Accordion>

// Wrong: own icon, uppercase caption, own sizes, a button in the summary
<Accordion elevation={0} sx={{ bgcolor: '#fafafa' }}>
  <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ fontSize: '0.9rem' }} />}>
    <Typography sx={{ fontWeight: 600, fontSize: '0.8rem', textTransform: 'uppercase' }}>Validations</Typography>
    <Button size="small">Add</Button>
  </AccordionSummary>
</Accordion>
```

## Check before PR

- [ ] The content is secondary; what most users need is not hidden
- [ ] No `elevation`, `expandIcon`, `variant` or colour/size `sx`
- [ ] Summary text `subtitle2`, sentence case, nothing interactive in the summary
- [ ] Closed by default, at most one section open by default
- [ ] No accordion inside an accordion

---

<!-- file: styleguide/components/chip.md -->

# Chip

Principle: a chip marks something the user should notice or can remove; ordinary properties stay plain text.

## Rules

| ID | Rule | Status |
|---|---|---|
| CHP-01 | A chip has one of three jobs: a **status** (Active, Planned, Bankrupt), a **removable value** (a search criterion, a selected option, SEL-05) or a **count** (in a quick filter, DG-18). Ordinary properties such as customer type, category or a date stay plain text, not chips. | Proposed |
| CHP-02 | A status chip is `<Chip size="small" variant="outlined" color=…>`. Filled only to single out one value in a set of chips of the same kind (for example the master role among several roles). | Proposed |
| CHP-03 | Status colour follows the meaning, the same everywhere: `success` = active, current, OK; `primary` = planned, scheduled, information; `warning` = needs attention (hidden, campaign, deviation); `error` = stops normal work (bankrupt, closed, blocked); `default` (grey) = neutral label. Never a colour only to make it stand out. | Proposed |
| CHP-04 | Use chips for what deviates. A status that most rows or objects have (Active on nearly every customer) is not shown as a chip, so the chips that do appear carry weight. | Proposed |
| CHP-05 | The same status chip appears everywhere the object is listed: next to the name in the page header, in search hits and in recently viewed lists. Put it right after the name. | Proposed |
| CHP-06 | Removable values are `<Chip size="small">` (filled, default colour) with `onDelete`; clicking the chip opens what it came from (PAT-7). | Proposed |
| CHP-07 | Size and shape come from the theme: no own `height`, padding or font size (STY-04). The label is short (one or two words), sentence case, with no icon unless the chip is abbreviated and needs a tooltip. | Proposed |

```jsx
// Right: status next to the name, outlined, colour by meaning
<Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
  <Typography variant="h5" component="h1">Inderøy Trelast AS</Typography>
  <Chip size="small" variant="outlined" color="error" label="Bankrupt" />
</Stack>

// Wrong: a plain property as a chip, own height
<Chip size="small" color="primary" label="Business" sx={{ height: 22 }} />
```

## Check before PR

- [ ] Every chip is a status, a removable value or a count; properties stay text (CHP-01)
- [ ] Status chips are small and outlined, filled only to single one out (CHP-02)
- [ ] Colour follows the meaning table, also across pages (CHP-03)
- [ ] Only deviating statuses get a chip (CHP-04)
- [ ] The status chip shows in header, search hits and recent lists alike (CHP-05)
- [ ] No own height, padding or font size on the chip (CHP-07)

---

<!-- file: styleguide/components/tabs.md -->

# Tabs

Principle: tabs switch between views of the same thing at the same level. A full-width line under the tabs shows where the tab area ends.

## Rules

| ID | Rule | Status |
|---|---|---|
| TAB-01 | Tabs always have a full-width divider line underneath: wrap `<Tabs>` in a `Box` with `borderBottom: 1, borderColor: 'divider'`. The line runs the full width of the area, not only under the tabs. As in production. | Adopted |
| TAB-02 | Use tabs for parallel views of the same object or list (Active / Inactive, Overview / Registers / Readings). Not for steps in a process (use a stepper), not for navigation to other pages, and not to hide a single short section. | Proposed |
| TAB-03 | At most five horizontal tabs. More than that: rethink the structure, or use vertical tabs on a detail page (TAB-04). | Proposed |
| TAB-04 | Horizontal tabs are the default. Vertical tabs (`orientation="vertical"`) only on a detail page with many sections, at the left, with the divider on the right (`borderRight: 1, borderColor: 'divider'`). | Proposed |
| TAB-05 | The selected tab is in the URL (`?tab=registers`), so a link, reload and the Back button open the same tab. | Proposed |
| TAB-06 | Tabs sit directly above the content they switch, below the page title and breadcrumbs. Not inside a card header. | Proposed |
| TAB-07 | Tab labels are one or two words, nouns, no icons. A count may follow in the label: "Inactive (3)". | Proposed |
| TAB-08 | Use the theme's `Tabs`/`Tab` unchanged: no custom colours, indicator or font size in `sx`. | Adopted |
| TAB-09 | Tabs switch between **different content**: another kind of object, another table, another view (Cases / Tasks, Outages / Timeline). When the choices are only variants or subsets of the same list (Ongoing / FASIT, My cases / All), use the segmented quick filter in the DataGrid toolbar instead (DG-18), or in the card header (CRD-24). | Adopted |

```jsx
// Right: full-width divider, selected tab in the URL
const [params, setParams] = useSearchParams();
const tab = params.get('tab') ?? 'active';

<Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
  <Tabs value={tab} onChange={(e, v) => setParams({ tab: v })} aria-label="Metering points">
    <Tab label="Active" value="active" />
    <Tab label="Inactive" value="inactive" />
  </Tabs>
</Box>
<Box sx={{ pt: 2 }}>{tab === 'active' ? <ActiveGrid /> : <InactiveGrid />}</Box>

// Right: vertical tabs on a detail page
<Box sx={{ display: 'flex', gap: 3 }}>
  <Tabs orientation="vertical" value={tab} onChange={onChange} sx={{ borderRight: 1, borderColor: 'divider', flexShrink: 0 }}>
    <Tab label="Overview" value="overview" />
    <Tab label="Registers" value="registers" />
    <Tab label="Readings" value="readings" />
  </Tabs>
  <Box sx={{ flex: 1, minWidth: 0 }}>{content}</Box>
</Box>

// Wrong: no divider, state only in memory, custom styling, icons, steps as tabs
const [tab, setTab] = useState(0);
<Tabs value={tab} onChange={(e, v) => setTab(v)} sx={{ '& .MuiTab-root': { fontSize: 13, color: '#0e6498' } }}>
  <Tab icon={<ListIcon />} label="Step 1: Choose customer" />
  <Tab icon={<EditIcon />} label="Step 2: Enter details" />
</Tabs>
```

## Check before PR

- [ ] `Tabs` wrapped in a `Box` with a full-width `borderBottom` (or `borderRight` for vertical tabs)
- [ ] At most five horizontal tabs
- [ ] Selected tab in the URL
- [ ] Short noun labels, no icons, no custom styling

---

<!-- file: styleguide/components/splitter.md -->

# Splitter (resizable panels)

Principle: when a list and its details sit side by side, the user decides how much room each gets. The handle is quiet until it is used.

## Rules

| ID | Rule | Status |
|---|---|---|
| SPL-01 | Use a splitter between two panels side by side that both need room, e.g. a table and the details of the selected row. Not for fixed layouts or between cards on a dashboard. | Adopted |
| SPL-02 | Look: a 16px wide zone between the panels with a 1px line in `divider` colour from top to bottom, and the `DragIndicator` icon (16px, `text.disabled`) in the middle. Hover and keyboard focus turn the icon `primary.main`. Cursor `col-resize`. No other styling. As in production. | Adopted |
| SPL-03 | Accessible: `role="separator"`, `aria-orientation="vertical"`, `aria-label` naming both panels ("Resize table and details panels"), `aria-controls` with both panel ids, `aria-valuenow`/`aria-valuemin`/`aria-valuemax` as the first panel's width in percent, and `tabIndex={0}`. A tooltip shows the label. | Adopted |
| SPL-04 | Keyboard: ← and → change the width, Home and End go to the limits. Double-click resets to the default split. | Adopted |
| SPL-05 | Each panel keeps a minimum width (in production 25–75 %). Remember the user's split for the page. | Proposed |
| SPL-06 | On narrow screens the panels stack or one is shown at a time, and the splitter is hidden. | Adopted |

```jsx
// Right: as in production
<Tooltip title="Resize table and details panels">
  <Box
    role="separator" aria-orientation="vertical" aria-label="Resize table and details panels"
    aria-controls={`${tableId} ${detailsId}`} aria-valuemin={25} aria-valuemax={75} aria-valuenow={Math.round(value)}
    tabIndex={0}
    onPointerDown={startDrag} onPointerMove={drag} onPointerUp={endDrag} onDoubleClick={() => resize(50)} onKeyDown={onKey}
    sx={{
      display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'col-resize', touchAction: 'none',
      color: 'text.disabled', position: 'relative',
      '&::before': { content: '""', position: 'absolute', top: 0, bottom: 0, width: '1px', bgcolor: 'divider' },
      '&:hover, &:focus-visible': { color: 'primary.main', outlineColor: 'primary.main' },
    }}
  >
    <DragIndicator sx={{ fontSize: 16, bgcolor: 'background.paper', zIndex: 1 }} />
  </Box>
</Tooltip>

// Wrong: a coloured bar, no keyboard, no label
<Box onMouseDown={startDrag} sx={{ width: 6, bgcolor: '#ccc', cursor: 'col-resize' }} />
```

## Check before PR

- [ ] 16px zone, 1px divider line, `DragIndicator` that turns primary on hover and focus
- [ ] `role="separator"` with label, `aria-controls`, values in percent and `tabIndex={0}`
- [ ] Arrow keys, Home/End and double-click work
- [ ] Hidden on narrow screens

---

<!-- file: styleguide/components/keyboard-shortcuts.md -->

# Keyboard shortcuts

Principle: the same key does the same thing on every page, so users learn it once. Shortcuts are an extra for experienced users; everything they do is also a visible control.

## Rules

| ID | Rule | Status |
|---|---|---|
| KEY-01 | **Shift+F toggles fullscreen.** Every page or view with a fullscreen function turns it on and off with Shift+F. Esc also leaves fullscreen. No other key combination for fullscreen. GUI/UX team decision. | Adopted |
| KEY-02 | **Shift+M toggles the map.** Every page or view with a map that can be shown and hidden turns it on and off with Shift+M. GUI/UX team decision. | Adopted |
| KEY-03 | A shortcut does nothing while focus is in a text field, text area, select or rich text editor (`input`, `textarea`, `select`, `contenteditable`), so typing a capital F or M never triggers it. It also ignores the key when Ctrl, Cmd or Alt is held, so browser and system shortcuts keep working. | Adopted |
| KEY-04 | The control the shortcut works (switch or icon button) has a tooltip with its name and the shortcut in brackets: "Fullscreen (Shift+F)", "Map (Shift+M)". The shortcut is never the only way: the control is always visible (A11Y-04). | Adopted |
| KEY-05 | The first time the user turns the map on with the control, an info snackbar shows "Tip: Shift+M toggles the map" once. Remember that it has been shown (per user, e.g. in local storage) and never show it again. | Adopted |
| KEY-06 | When fullscreen opens, a short message at the top centre says "Press Shift+F to exit fullscreen" and hides by itself after about two seconds. It does not mention Esc, which users already know. In fullscreen the fullscreen and map controls move to the top right of the fullscreen view, so they can still be reached. | Adopted |
| KEY-07 | A shortcut only works on the page or tab that shows the function (no listener on hidden tabs or other pages), and it calls the same handler as the control, so the state and the control always agree. | Adopted |

```jsx
// Right: one listener, skips text fields and modifier keys, same handlers as the switches (KEY-01 to KEY-03, KEY-07)
useEffect(() => {
  if (!active) return undefined;
  const onKey = (e) => {
    if (!e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
    const el = e.target;
    if (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return;
    const k = e.key.toLowerCase();
    if (k === 'f') { e.preventDefault(); toggleFullscreen(); }
    if (k === 'm') { e.preventDefault(); toggleMap(); }
  };
  window.addEventListener('keydown', onKey);
  return () => window.removeEventListener('keydown', onKey);
}, [active, toggleFullscreen, toggleMap]);

// Right: the shortcut in the tooltip (KEY-04)
<Tooltip title="Fullscreen (Shift+F)">
  <FormControlLabel label="Fullscreen" control={<Switch size="small" checked={full} onChange={(e) => setFull(e.target.checked)} />} />
</Tooltip>

// Right: exit hint when fullscreen opens (KEY-06)
<Snackbar open={hint} autoHideDuration={2200} onClose={() => setHint(false)}
  anchorOrigin={{ vertical: 'top', horizontal: 'center' }} message="Press Shift+F to exit fullscreen" />

// Wrong: fires while typing, another key per page, shortcut not shown anywhere
window.addEventListener('keydown', (e) => { if (e.key === 'F') setFull((v) => !v); });
<Switch checked={full} onChange={...} />  // no tooltip
// Ctrl+Shift+F on one page, F11 on another
```

## Check before PR

- [ ] Fullscreen toggles with Shift+F and closes with Esc (KEY-01)
- [ ] A map that can be hidden toggles with Shift+M (KEY-02)
- [ ] Typing F or M in a field does nothing; Ctrl/Cmd/Alt combinations are left alone (KEY-03)
- [ ] The control's tooltip shows the shortcut, e.g. "Fullscreen (Shift+F)" (KEY-04)
- [ ] The map tip shows once, the first time only (KEY-05)
- [ ] Fullscreen shows "Press Shift+F to exit fullscreen" and the controls stay reachable (KEY-06)
- [ ] No shortcut works on a hidden tab or another page (KEY-07)

---

<!-- file: styleguide/components/breadcrumbs.md -->

# Breadcrumbs

Principle: the user always sees where they are and can go one level up.

| ID | Rule | Status |
|---|---|---|
| BRC-01 | Every page below the top level has breadcrumbs at the top, above the page title. | Adopted |
| BRC-02 | The first crumb is "Home" and is a link. | Adopted |
| BRC-03 | Crumbs with their own page are links. Crumbs without their own page (a group in the menu) are shown as text without a link. | Adopted |
| BRC-04 | The last crumb is the current page, without a link, in a muted colour (`text.secondary`). | Adopted |
| BRC-05 | Look as in production (`components/@extended/Breadcrumbs.tsx`): normal text colour, weight 500, underline and `primary.dark` (light) / `primary.light` (dark) only on hover and focus. Do not style breadcrumbs per page. | Adopted |
| BRC-06 | Crumb names are the same as in the menu and the page title. | Adopted |
| BRC-07 | Detail page: the last crumb is the object's name or ID ("GSRN 707057500012345678"). | Adopted |
| BRC-08 | Menus have at most two levels. A submenu never opens another submenu. | Proposed (source: WIP draft) |
| BRC-09 | The start page (Home, the dashboard) has no breadcrumbs. It is the top of the hierarchy, so a trail would only point to itself. The content starts where the breadcrumbs would have been. | Adopted |
| BRC-10 | Every page that is not approved for production is marked after its name in the breadcrumbs: `(alpha)` when only internal users have access, `(beta)` when customers have access for testing. The mark is removed only when the page is approved for production. Lowercase plain text in the crumb's own style, no chip or colour. On subpages it stays on the page that is in alpha or beta, not on the last crumb. The menu already groups these pages under Beta and Alpha, so the menu item has no suffix. | Adopted |

```jsx
// Right
<Breadcrumbs aria-label="Breadcrumb">
  <Link component={RouterLink} to="/">Home</Link>
  <Typography color="text.primary">Admin</Typography>       {/* group, no page of its own */}
  <Link component={RouterLink} to="/admin/iam">Users and access</Link>
  <Typography color="text.secondary" aria-current="page">Anna Berg</Typography>
</Breadcrumbs>

// Right: page in beta (BRC-10)
<Typography color="text.secondary" aria-current="page">Measurement (beta)</Typography>

// Wrong: chip in the breadcrumbs
<Typography color="text.secondary" aria-current="page">Measurement <Chip label="BETA" color="warning" /></Typography>

// Wrong: last crumb is a link, custom colour, decorative icon
<Breadcrumbs>
  <Link href="/"><HomeIcon /> Home</Link>
  <Link href="/admin/iam/anna" sx={{ color: '#0e6498', fontWeight: 700 }}>Anna Berg</Link>
</Breadcrumbs>
```

---

<!-- file: styleguide/components/top-menu.md -->

# Top menu (icons on the right)

Principle: what the user must see without searching is always visible. The rest is in one ⋮ menu with text. Nothing slides out or moves.

| ID | Rule | Status |
|---|---|---|
| TOP-01 | Always visible icon buttons, from the left: Notifications, Favorites (TOP-11), Documentation, (Language on bilingual pages), light/dark, profile. Each has a tooltip and an `aria-label` (BTN-06). | Adopted |
| TOP-02 | The ⋮ button (`MoreVert`, BTN-12) is at the far right, after the profile, and opens a normal `Menu` with text: Data exchange, Developer, Admin (opens the settings overview, PAT-6), then a `Divider` and Settings. No icons in the menu items (ICN-03). | Adopted |
| TOP-03 | Notifications shows the unread count with a `Badge` (`color="error"`). No badge when everything is read. Notifications are never hidden in a menu. | Adopted |
| TOP-04 | No grid icon (Apps) for "more actions": it means "switch app". No button that slides out more icons. | Adopted |
| TOP-05 | Help and Send us feedback are not shown in the top menu. Settings is not a separate icon button; it is the last item in ⋮ (TOP-02). | Adopted |
| TOP-06 | Settings (last item in ⋮) opens a right `Drawer` (DRW-01), not a dialog. Each change applies at once and is remembered for the user, so there is no button row: only the close button in the header (no Save, Done or Close buttons). Personal: Language and Number format as select fields (FRM-01), then "Use favorites" as a `Switch` row (on by default, TOP-11). Workspace: Manage widgets, collapsed by default; opening it shows one `Checkbox` per dashboard card (FRM-13) and the note "At least one widget must remain visible." (the last checked box is disabled). Choosing cards lives only here, not in a menu on the dashboard. Other (replaces "Advanced settings"), collapsed by default: the "Other" row with `ExpandMore` opens it (same as Manage widgets): Mark as test (`Switch` at the right end of the row; shows a `Chip` "Test" (`color="warning"`) next to the logo) and Restart guided tour. Rows are `ListItemButton` with primary and secondary text and a `ChevronRight` (or the `Switch`). Section titles `h5`. | Proposed (on trial) |
| TOP-07 | Clicking Notifications opens a `Popover` below the bell: title "Notifications" (`h4`), then the newest messages, each with a short title, one line of detail and the time (`body2`, `text.secondary`). Unread titles are `h5` (500). Opening the list marks everything as read and removes the badge. With no messages: "No new notifications" in `text.secondary`. | Proposed |
| TOP-08 | The profile button opens a `Menu` anchored below it (MNU-16): first the signed-in user as an `Avatar` (initials or photo, 32px) with the name in `h5`, not clickable, then a `Divider` and "Log out". No icon on the menu item (MNU-13). Log out ends the session and goes to the sign-in page. | Adopted |
| TOP-09 | The product logo at the left end of the top bar links to Home (the dashboard), the same target as the first breadcrumb (BRC-02). | Adopted |
| TOP-10 | A mockup page shows one line right-aligned just under the top bar, where the production app shows its build reference: "Mockup · updated DD.MM.YYYY · style guide 1.N" (`body2`, `text.secondary`). The date is the last change to the page's own files and the version is the style guide version at that time. Both are generated when the page is committed or built, never typed by hand. Leave out the version if the page is older than the guide. | Adopted |
| TOP-11 | Favorites work like browser bookmarks. The star is filled (`Star`) when the current page is a favorite, otherwise outlined (`StarBorder`). Clicking it opens a `Popover` below the star: title "Favorites" (`h4`), the favorites as links, a `Divider`, and one action for the current page: "Add to favorites" or "Remove from favorites". Only the list scrolls; the title and the action are always visible. No limit on the number of favorites. The global search lists favorites first when the field is empty. No stars on the links in the main menu and no separate Favorites tab. "Use favorites" off in Settings hides the star and the favorites in search, and keeps the saved ones. | Adopted |

```jsx
// Right
<Tooltip title="Notifications"><IconButton aria-label="Notifications, 3 unread">
  <Badge badgeContent={3} color="error"><NotificationsOutlined /></Badge>
</IconButton></Tooltip>
<Tooltip title="Favorites"><IconButton aria-label={isFavorite ? "Favorites, this page is a favorite" : "Favorites"}>
  {isFavorite ? <Star /> : <StarBorder />}
</IconButton></Tooltip>
<Tooltip title="Documentation"><IconButton aria-label="Documentation"><MenuBookOutlined /></IconButton></Tooltip>
{/* light/dark, profile */}
<IconButton aria-label="More" onClick={openMenu}><MoreVert /></IconButton>
<Menu …>
  <MenuItem>Data exchange</MenuItem>
  <MenuItem>Developer</MenuItem>
  <MenuItem>Admin</MenuItem>
  <Divider />
  <MenuItem>Settings</MenuItem>
</Menu>
```

Decided by the GUI/UX team 2026-12-02. ⋮ is at the far right so it matches the ⋮ menus elsewhere in the solution (always last in the row). Settings added to the bottom of ⋮ 2026-12-03, since it is used in prod. Its dialog with both Close and Done (which did the same thing) was replaced by an instant-apply drawer (TOP-06). The Documentation icon stays a direct link. Admin added below Developer 2026-12-04. Profile menu with Log out added 2026-12-07, as in prod but without the icon on the menu item. The mockup stamp under the top bar (TOP-10) added 2026-12-09, so a mockup is never mistaken for a test environment and shows how current it is. Favorites (TOP-11) added 2026-12-23: a quick way to the few pages a user needs daily, without more items in the main menu. It can be turned off because some customers only have a few pages.

---

<!-- file: styleguide/components/states.md -->

# Empty, loading, error and no access

Principle: the user always knows whether something is loading, whether it is empty, and why. One indicator at a time.

## Empty

| ID | Rule | Status |
|---|---|---|
| STA-01 | Never the default "No rows". The text tells the user in plain words why it is empty, in this context. Pattern: "No [things] [context]." When the context is a choice on the page (period, filter), name the chosen value. Examples: "No cases assigned to you.", "No late-payment interest for Q3 2026." | Proposed (source: WIP draft) |
| STA-02 | Tell an empty table from an empty search: `noRowsLabel` ("No users yet.") and `noResultsOverlayLabel` ("No users match the search."). | Adopted |
| STA-03 | If the user can fix the emptiness, say how in the same sentence or with one text button: "No members yet. Add people above." | Adopted |
| STA-04 | No illustrations or large icons in empty states. | Adopted |
| STA-05 | Empty page (not a table): `<Typography variant="bodyLarge" color="text.secondary">`, left-aligned where the content would have been. | Proposed |
| STA-06 | A summary or control panel that waits for a user action (fill in, then press a button) shows one line in `text.secondary` that names the step, not fields with `–`. Its status, alerts and actions are hidden until they have a value. If the content it would summarise is empty, the line says so: "No rows to distribute for Q3 2026." `–` (EMP-01) is only for a single field without a value. | Proposed |

## Loading

| ID | Rule | Status |
|---|---|---|
| STA-10 | Table: skeleton via DataGrid `loading` (DG-10). | Proposed (source: WIP draft) |
| STA-11 | A card or panel that fetches data: `<Skeleton variant="rounded">` at the height of the content. | Proposed |
| STA-12 🔧 | The loading indicator is `<LinearProgress />` (indeterminate), at the top of the area that is loading (page, card, drawer). No `CircularProgress` in new code. Exception: `loading` on a `Button` (BTN-13), which MUI draws itself. | Adopted |
| STA-13 | A button waiting for a response: `loading` on the button (BTN-13). | Adopted |
| STA-14 | Never more than one loading indicator for the same content (no spinner on top of a skeleton). | Proposed (source: WIP draft) |
| STA-15 | Show no indicator until 300 ms have passed, so fast responses do not flicker. | Proposed |

> Decision 2026-12-02 (GUI/UX team): linear is the new indicator. Production uses `CircularProgress` in about 90 places today; those are to be replaced over time. Lint candidate: forbid importing `CircularProgress` in new files.

## Error

| ID | Rule | Status |
|---|---|---|
| STA-20 | Loading failed: `<Alert severity="error">` where the content should have been, saying what failed, with a "Try again" button (`action`). See [alert-snackbar](alert-snackbar.md). | Proposed |
| STA-21 | Error text says what the user can do, not technical codes. A code/ID can go in `bodySmall` below. | Proposed |

## No access

| ID | Rule | Status |
|---|---|---|
| STA-30 | The page is shown with the normal shell (menu, breadcrumbs). The content is an `h1` title "No access", one sentence on why and who can give access, and one "Go to Home" button (`variant="contained"`). | Proposed (source: WIP draft) |
| STA-31 | Part of a page without access: hide the part completely if the user gains nothing from knowing it exists; otherwise show "No access" in `text.secondary` where the content would have been. | Proposed |

```jsx
// Right: empty table, the text says why (STA-01)
localeText={{ noRowsLabel: `No late-payment interest for Q${quarter} ${year}. Choose another quarter to see earlier periods.` }}

// Right: panel waiting for an action (STA-06)
<Typography variant="bodyMedium" color="text.secondary">Fill in correction year, correction quarter and amount, and press Distribute.</Typography>

// Right: no access
<Stack spacing={2} sx={{ maxWidth: 480 }}>
  <Typography variant="h1">No access</Typography>
  <Typography variant="bodyMedium">You don't have access to Price models. Ask an administrator in your organisation.</Typography>
  <Box><Button variant="contained" component={RouterLink} to="/">Go to Home</Button></Box>
</Stack>

// Wrong: empty state
localeText={{ noRowsLabel: 'No rows' }}
<Stack><Typography>Distributed amount</Typography><Typography>–</Typography></Stack>  // panel waiting for Distribute: one line instead (STA-06)
<Box sx={{ textAlign: 'center' }}><InboxIcon sx={{ fontSize: 96 }} /><Typography>Nothing here!</Typography></Box>
```

---

<!-- file: styleguide/components/comments.md -->

# Comments and rich text

Principle: writing a comment is one quiet field until the user starts; the thread shows who wrote what and when.

## Rules

### Writing

| ID | Rule | Status |
|---|---|---|
| CMT-01 | The comment field sits above the thread. Before focus it is one line with the placeholder "Write a comment…". On focus it grows, shows the formatting toolbar and the buttons. As in production. | Proposed |
| CMT-02 | Formatting uses the shared rich text editor (Quill). The toolbar has text formats, lists, link, quote, code and attach file, nothing else: no colours, fonts or font sizes. The toolbar is hidden until the user writes. | Proposed |
| CMT-03 | Buttons under the field, right-aligned (BTN-10): `Cancel` (text button) and `Save` (contained), both `size="small"`. `Save` is disabled while the field is empty or, when editing, unchanged. `Cancel` empties the field and collapses it. | Proposed |
| CMT-04 | If saving fails, the text stays in the field and an `<Alert severity="error">` under it says what failed (STA-21). Do not clear the field on error. A saved edit gives a success toast through `notify` (SNB-09). | Proposed |
| CMT-05 | Use the rich text editor for text people write to people: comments, case descriptions, emails. The code editor (CodeMirror) is only for code and expressions such as JSON or formulas, never for user text. | Proposed |

### The thread

| ID | Rule | Status |
|---|---|---|
| CMT-10 | Newest comment first, right under the comment field. | Proposed |
| CMT-11 | Each comment: `Avatar` 28px with the author's initial, the author's name in `subtitle2`, the time in `caption` `text.secondary` as `DD.MM.YYYY HH:mm` in a `<time>` element, then the text in `body2`. As in production. | Proposed |
| CMT-12 | A changed comment shows "Edited DD.MM.YYYY HH:mm" after the time, in the same style. | Proposed |
| CMT-13 | Only the author can edit. `Edit` is a small text button with `EditOutlined` after the time, and the comment is edited in place with the same field and buttons as CMT-03. | Proposed |
| CMT-14 | No comments: "No comments yet." in `text.secondary` (STA-01, STA-05). Loading: `LinearProgress` at the top of the thread (STA-12), not a spinner. | Proposed |

```jsx
// Right: one comment in the thread
<Stack component="article" direction="row" spacing={1.5} sx={{ alignItems: 'flex-start' }}>
  <Avatar sx={{ width: 28, height: 28, typography: 'body2' }}>K</Avatar>
  <Box sx={{ flex: 1, minWidth: 0 }}>
    <Stack direction="row" useFlexGap sx={{ alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
      <Typography variant="subtitle2">Kari Nordmann</Typography>
      <Typography component="time" dateTime="2026-12-14T09:12" variant="caption" color="text.secondary">14.12.2026 09:12</Typography>
      <Button size="small" startIcon={<EditOutlined />}>Edit</Button>
    </Stack>
    <Typography variant="body2">The meter was replaced on site.</Typography>
  </Box>
</Stack>

// Wrong: relative time, bold name in body text, delete as a red icon, spinner while loading
<Box>
  <b>Kari Nordmann</b> · 2 hours ago <IconButton color="error"><Delete /></IconButton>
  <CircularProgress />
</Box>
```

## Check before PR

- [ ] Comment field above the thread, one line until focus
- [ ] Toolbar without colours, fonts or sizes; hidden until the user writes
- [ ] `Cancel` and `Save`, small, right-aligned; `Save` disabled while empty or unchanged
- [ ] Text kept and an error alert shown when saving fails
- [ ] Newest first; name, `DD.MM.YYYY HH:mm` and "Edited" as in CMT-11 and CMT-12
- [ ] Only the author sees `Edit`
- [ ] Empty text and `LinearProgress`, no spinner

---

<!-- file: styleguide/components/file-upload.md -->

# File upload

Principle: the user knows before choosing which files are allowed, sees what was chosen, and is told per file what went wrong.

## Rules

| ID | Rule | Status |
|---|---|---|
| UPL-01 | Two forms only. An upload area (import, documents): a drop zone with a `Choose files` button. A single attachment in a form or comment: a text button `Attach file` with `AttachFileOutlined`. Not an icon button alone. | Proposed |
| UPL-02 | Drop zone look: 1px dashed border in `divider`, `borderRadius: 1`, padding `3`, centred `body2` text "Drag files here or" followed by the `Choose files` text button. While a file is dragged over it the border turns `primary.main`. No hex colours, no illustration (STA-04). | Proposed |
| UPL-03 | Under the drop zone or button, before anything is chosen, say which files are allowed in `caption` `text.secondary`: "CSV or XLSX, up to 10 MB". The same limits are set in code (`accept`, `maxSize`). | Proposed |
| UPL-04 | Each chosen file is a row: `InsertDriveFileOutlined`, the file name in `body2`, the size in KB or MB (`1.4 MB`, never bytes) in `text.secondary`, and a remove `IconButton` with `CloseOutlined` and `aria-label="Remove {file name}"` in the default colour, not red. | Proposed |
| UPL-05 | A rejected file stays in the list with the reason under its name in `error.main` `caption`, naming the limit: "report.pdf is 14 MB. The limit is 10 MB." No separate red box for rejections. | Proposed |
| UPL-06 | While a file uploads, its row shows `LinearProgress` (STA-12). If the upload fails, the row says so and offers `Try again` (STA-20). | Proposed |
| UPL-07 | The button is a real button that opens the file dialog, so the upload works with the keyboard and screen readers; dragging is only a shortcut. | Proposed |

```jsx
// Right: drop zone with button and limits, file row with size and neutral remove
<Box {...getRootProps()} sx={{ border: 1, borderStyle: 'dashed', borderColor: isDragActive ? 'primary.main' : 'divider', borderRadius: 1, p: 3, textAlign: 'center' }}>
  <input {...getInputProps()} />
  <Typography variant="body2" component="span">Drag files here or </Typography>
  <Button onClick={open}>Choose files</Button>
</Box>
<Typography variant="caption" color="text.secondary">CSV or XLSX, up to 10 MB</Typography>
<Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
  <InsertDriveFileOutlined fontSize="small" />
  <Typography variant="body2">readings-q3.csv</Typography>
  <Typography variant="body2" color="text.secondary">1.4 MB</Typography>
  <IconButton size="small" aria-label="Remove readings-q3.csv"><CloseOutlined fontSize="small" /></IconButton>
</Stack>

// Wrong: hex border, size in bytes, red delete icon, limits only in the error
<Box sx={{ border: '1px solid #d9d9d9' }}>Drop here</Box>
<Typography>readings-q3.csv · 1468006 bytes</Typography>
<IconButton color="error"><Delete /></IconButton>
```

## Check before PR

- [ ] Drop zone with `Choose files`, or `Attach file` text button for a single attachment
- [ ] Dashed `divider` border, primary while dragging, no hex
- [ ] Allowed types and size shown before choosing, and set in code
- [ ] File rows with size in KB/MB and a neutral remove button with a label
- [ ] Rejected files show the reason and the limit
- [ ] `LinearProgress` while uploading, `Try again` on failure

---

<!-- file: styleguide/patterns/list-page.md -->

# Pattern: list page (PAT-1)

Principle: the same kind of screen looks the same everywhere. Pick the pattern first, then the components.

Use when the main content is a list of things the user searches and opens (users, cases, price models). When the source is too large to show before the user has given criteria, use the [search page](search-page.md) (PAT-7) instead.

1. Breadcrumbs (BRC-01).
2. Tabs (`<Tabs>`) if the page has several lists, with a full-width divider underneath ([tabs](../components/tabs.md)). No more than five tabs.
3. One card with the DataGrid. Its toolbar is inside the card, above the column headers (DG-15): quick filters on the left; the add action ("New case", neutral text button with +, not blue), Columns, Filters, Export, Search and ⋮ on the right.
4. No page title, card title, search field or main button above the table when the breadcrumbs and/or tabs name the list (DG-07, DG-16). Filters via the DataGrid panel (DG-05).
5. DataGrid that fills the height (DG-03). Footer: count only for small data, pagination for large data (DG-04).
6. Clicking a row opens details in a drawer ([edit-in-drawer](edit-in-drawer.md)) or a [detail page](detail-page.md).

```
┌ Home / Case Management ───────────────────────────────────────────────┐
│ Cases | Tasks                                                         │
│ ───────────────────────────────────────────────────────────────────── │
│ ┌───────────────────────────────────────────────────────────────────┐ │
│ │ [My cases 15|Metering 11|All]   + New case  ▥  ▽  ⤓  🔍  ⋮        │ │
│ │ Case ──── Title ─────────── Status ──── Priority ──── Team        │ │
│ │ …                                                                 │ │
│ │                                                             footer│ │
│ └───────────────────────────────────────────────────────────────────┘ │
└───────────────────────────────────────────────────────────────────────┘
```

Toolbar icons: ▥ Columns, ▽ Filters (blue dot when a filter is set, DG-23), ⤓ Export, 🔍 Search, ⋮ more actions. No Density or sort button (DG-01).

Check: everything for the table is in its toolbar; nothing above the table but breadcrumbs and tabs; no custom filter fields.

---

<!-- file: styleguide/patterns/detail-page.md -->

# Pattern: detail page (PAT-2)

Use when one object has so much content that it needs its own page (metering point, case).

1. Breadcrumbs where the last crumb is the object's name/ID (BRC-07).
2. Title `h1` with the object's name. Key facts (status, ID) in `bodyMedium`/`text.secondary` below.
3. Actions: one primary on the right of the title if there is an obvious main action, the rest in a ⋮ menu next to it ([menus](../components/menus.md)).
4. Content in cards ([card](../components/card.md)) with `gap: 2` (SPC-04). Card title `h4`. Tabs only if the content is clearly divided.
5. Display fields as label above value (see [form-fields](../components/form-fields.md#display-fields-read-only)), empty values `–`.

---

<!-- file: styleguide/patterns/edit-in-drawer.md -->

# Pattern: view and edit in a drawer (PAT-3)

Use to view or change one item without leaving the list.

1. Clicking a row or "Add …" opens a `Drawer` from the right (DRW-01).
2. View first: values as text. "Edit" (text button or icon button) makes the fields editable, or the drawer opens straight into editing when creating.
3. Fixed button row at the bottom: Cancel, primary (DRW-04).
4. Saving: `loading` on the button, the drawer closes, snackbar "User registered", the list shows the change.
5. Errors: field errors below the field (FRM-07), other errors in an `Alert` at the top of the drawer. The drawer stays open.

See [dialog-drawer](../components/dialog-drawer.md) for the code.

## Edit an item in one place only (PAT-3-01, Adopted)

An item is edited only in its own list. When it shows up inside another item, for example a user in a group's member list, show its name as plain text: no link and no drawer, and the row is not clickable. Only actions that belong to the context stay there, such as "Remove" from the group. Opening or linking to the item from the other context makes it unclear whether a change applies to the item or to the context.

---

<!-- file: styleguide/patterns/remove-with-undo.md -->

# Pattern: remove with Undo (PAT-4)

Use when something is taken out of a list, group or link and can be put back (Remove, Archive). Replaces a confirmation dialog.

1. One click on "Remove" (text button in the row or item in ⋮) removes at once.
2. Snackbar (SNB-01, SNB-05, SNB-08): "Anna Berg removed from Data analysts" with `Undo`, `autoHideDuration={6000}`.
3. Undo puts the item back in the same place.
4. No dialog. Confirmation (DLG-04) only for a Delete that cannot be undone.

```jsx
const remove = (row) => {
  setRows((r) => r.filter((x) => x.id !== row.id));
  toast(`${row.name} removed from ${group.name}`, () => setRows((r) => insertAt(r, row, index)));
};

<Snackbar open={open} anchorOrigin={{ vertical: 'top', horizontal: 'right' }} autoHideDuration={undo ? 6000 : 2600}
  onClose={(_e, reason) => reason !== 'clickaway' && setOpen(false)}>
  <Alert variant="filled" severity="success" onClose={() => setOpen(false)}
    action={undo && <Button color="inherit" size="small" onClick={() => { undo(); setOpen(false); }}>Undo</Button>}>
    {text}
  </Alert>
</Snackbar>
```

---

<!-- file: styleguide/patterns/save-settings.md -->

# Pattern: settings saved together (PAT-5, proposed)

Use on configuration pages where several changes are saved together.

1. "Unsaved changes" in `bodySmall`/`text.secondary` appears when something has changed.
2. Save and Revert are visible buttons when there are changes (Save `contained`, Revert a text button). When navigating away with unsaved changes: a "Discard changes?" dialog.

---

<!-- file: styleguide/patterns/settings-overview.md -->

# Pattern: settings overview (PAT-6, proposed)

Use for the Admin page that leads to all settings pages. Replaces a menu or dropdown that keeps growing.

1. One card per domain (Case management, Metering point, Users and access, Pricing and billing, System …). Card title `h4` (CRD-11), with a divider between the title and the list (CRD-13).
2. In the card: a list of links to the domain's settings pages. Each link has one line of description below it in `bodySmall`/`text.secondary`.
3. The link is the setting's name (`Link`, `underline="hover"`). The whole card is not clickable (CRD-23).
4. Cards in a grid that fills the width (`repeat(auto-fill, minmax(18rem, 1fr))`), `gap: 2` (CRD-15). Cards in the same row have equal height (CRD-14).
5. No page title: the breadcrumbs name the page (TYP-05). One search field above the cards, on the left (`TextField` with label "Search" and a search icon). It matches setting names, descriptions and domain names; a match on the domain shows the whole card. Cards without matches are hidden; with no matches at all, one line in `text.secondary`: "No settings match the search." No tabs or filter chips.
6. A user sees only the domains and settings they have access to. A card with no links is hidden.

```jsx
<Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(18rem, 1fr))', gap: 2 }}>
  {domains.map((d) => (
    <Box component="section" key={d.id} sx={cardSx}>
      <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
        <Typography variant="h4" component="h2">{d.name}</Typography>
      </Box>
      <Box component="ul" sx={{ listStyle: 'none', m: 0, px: 2, py: 1 }}>
        {d.items.map((s) => (
          <Box component="li" key={s.id} sx={{ py: 1 }}>
            <Link href={s.href} underline="hover">{s.label}</Link>
            <Typography variant="bodySmall" color="text.secondary">{s.description}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  ))}
</Box>
```

## Check before PR

- [ ] One card per domain, divider under the title, links inside, card itself not clickable
- [ ] Description in `bodySmall`/`text.secondary`, no icons (ICN-03)
- [ ] Only domains and settings the user has access to
- [ ] Search hides cards without matches and shows a line when nothing matches

---

<!-- file: styleguide/patterns/search-page.md -->

# Pattern: search page (PAT-7, proposed)

Principle: the user states what they look for first, then gets the results in a table below. Every search page has the same order: what to search in, the search field, extra criteria, results.

Use when nothing can be shown before the user has given criteria, because the source is large or slow (customers, metering points, installations). When the whole list can be loaded at once, use a [list page](list-page.md) with the toolbar's quick filter instead.

1. **Breadcrumbs, no page title** (BRC-01, TYP-05). Tabs only for different content, such as Search / Saved searches (TAB-09), with the selected tab in the URL (TAB-05).
2. **One search card at the top** (`cardSx`, `p: 2`, `gap: 2` inside), left-aligned, in this order:
   1. *What to search in*, when there are 2–5 kinds: a `RadioGroup row` with a `FormLabel` on the same line ("Search in"), `size="small"`, text `body2` (SEL-02, FRM-13). Changing it changes the placeholder of the search field.
   2. *One search field*, not one field per identifier: `TextField size="small"` with the label "Search" and a placeholder that lists what can be searched ("Name, customer ID, address, metering point or phone", FRM-09). If the user must say which identifier the text is (ID / Alternative ID / Meter ID), put that choice as radios above the field (step i).
   3. *The Search button* right after the field: `variant="contained"`, `type="submit"`, so Enter searches (BTN-01, FRM-12). While the search runs: `loading` on the button (BTN-13). Optional: a text button "Reset search" right after it, when there are criteria besides the field (BTN-11, TXT-09).
   4. *Extra criteria* as chips below the field: `Chip size="small"` with `onDelete`, text "Field: value" ("City: Bergen") or "Field condition value" ("Email is empty"). After the chips, an outlined `size="small"` "Add filter" button (BTN-02). Clicking a chip or "Add filter" opens the filter drawer (step 3). Removing a chip searches again when results are shown.
3. **Filter drawer** (right, `32rem`, DLG-02, DRW-01–04): one group per filter with Field (select), Condition (is, is not, contains, is empty …) and Value; the value field follows the field type (text, select, date) and is hidden for conditions without a value. A delete icon button per filter (ICN-04), a text button "Add filter" below the last one, and Cancel + "Apply filters" in the button row. Apply runs the search and closes the drawer. A filter without a value gets "Enter a value." below it (FRM-07).
4. **Before the first search there is no table**, not even an empty one: only the search card (and the saved searches tab). Exception: a page whose search has a meaningful default (the last 24 hours of one metering point) shows the default results at once.
5. **Results** in one card below the search card (`gap: 2`, SPC-04), a DataGrid that fills the height (DG-03):
   - Toolbar as on list pages (DG-15), with the title `h4` at the left of the toolbar row: "Search results", or the name of the saved search that was run.
   - The toolbar's quick filter searches *in the results* and is labelled so ("Search in results"). The DataGrid filter panel filters the rows that came back. Criteria that go to the source belong in the search card. (This is why a search page has criteria above the table, which DG-05 and DG-16 do not allow on list pages.)
   - Loading: skeleton rows (DG-10) together with `loading` on the Search button.
   - No results: `noRowsLabel` says how to get results: "No results. Try other words or fewer filters." (STA-03).
   - Footer: count for small results, server-side pagination for large (DG-04).
   - Columns: the most used ones visible, the rest available under Columns (hidden by default). Identifiers that have their own page are links.
6. **Saving a search** (when the page has saved searches): a text button "Save search" right after the Search button (BTN-11). It opens a drawer with one field, Name (DLG-03), and Cancel + Save. A search is saved with its kind, its search text and its criteria. After saving, a snackbar says where it went ("Saved under Saved searches as "Bergen customers""), and the results title becomes the name.
7. **Saved searches** (optional, second tab): cards grouped by topic, as in the [settings overview](settings-overview.md) (title `h4`, divider, list of links). The user's own searches come first in a "My searches" card: each link has a one-line summary of its kind and criteria below it in `bodySmall`/`text.secondary`, and a ⋮ with "Rename…" and, after a divider, "Remove" (MNU-10, MNU-11). Remove has no confirmation, but Undo in the snackbar (PAT-4). With no own searches the card says how to make one: "No saved searches yet. Use Save search on the Search tab." (STA-03). Shared and recent searches follow in their own cards, with the time in `bodySmall`/`text.secondary` below each recent one ("12 min ago"). Clicking a saved search switches to the Search tab, fills in its kind, text and criteria as chips, and runs it.
```
┌ Home / Advanced search ─────────────────────────────────────────────┐
│ Search | Saved searches                                             │
│ ─────────────────────────────────────────────────────────────────── │
│ ┌─────────────────────────────────────────────────────────────────┐ │
│ │ Search in (•) Customers ( ) Infrastructure                      │ │
│ │ [Search: Name, customer ID, address …  ] [Search] Save search   │ │
│ │ (City: Bergen ×) (Status: Active ×) [Add filter]                │ │
│ └─────────────────────────────────────────────────────────────────┘ │
│ ┌─────────────────────────────────────────────────────────────────┐ │
│ │ Search results                         ↻  ▥  ▽  ⤓  🔍  ⋮         │ │
│ │ Customer ID ── Name ──────── Address ───── City ── Status       │ │
│ │ …                                                     9 results │ │
│ └─────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
```

Toolbar icons: ↻ Refresh, ▥ Columns, ▽ Filters (blue dot when a filter is set, DG-23), ⤓ Export, 🔍 Search, ⋮ more actions. No Density or sort button (DG-01).

```jsx
// Right
<Box component="form" role="search" onSubmit={submit} sx={{ ...cardSx, p: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
    <FormLabel id="scope" sx={{ typography: 'body2', color: 'text.secondary' }}>Search in</FormLabel>
    <RadioGroup row aria-labelledby="scope" value={scope} onChange={onScope}>
      <FormControlLabel value="customers" control={<Radio size="small" />} label="Customers" slotProps={{ typography: { variant: 'body2' } }} />
      <FormControlLabel value="infra" control={<Radio size="small" />} label="Infrastructure" slotProps={{ typography: { variant: 'body2' } }} />
    </RadioGroup>
  </Box>
  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', maxWidth: '40rem' }}>
    <TextField size="small" label="Search" placeholder="Name, customer ID, address, metering point or phone" sx={{ flex: 1 }} />
    <Button variant="contained" type="submit" loading={loading}>Search</Button>
  </Box>
  <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1 }}>
    {filters.map((f) => <Chip key={f.id} size="small" label={chipLabel(f)} onClick={openFilters} onDelete={() => remove(f.id)} />)}
    <Button variant="outlined" size="small" onClick={openFilters}>Add filter</Button>
  </Box>
</Box>

// Wrong: one field per identifier, criteria in a side panel, an empty table before the user has searched
<Stack direction="row">
  <Box sx={{ width: 280 }}><TextField label="ID" /><TextField label="Alternative ID" /><TextField label="Meter ID" /></Box>
  <DataGrid rows={[]} … />
</Stack>
```

## Check before PR

- [ ] Order in the search card: search in, search field + Search, criteria chips + Add filter
- [ ] One search field; Enter searches; `loading` on the Search button
- [ ] No table before the first search (unless the page has a meaningful default search)
- [ ] Results card: title `h4` in the toolbar, quick filter labelled "Search in results", specific `noRowsLabel`
- [ ] Filter drawer on the right with Cancel + Apply filters
- [ ] With saved searches: Save search after Search; My searches first, with ⋮ Rename… / Remove (Undo)

---

<!-- file: styleguide/patterns/quick-view.md -->

# Pattern: quick view in a large dialog (PAT-8)

Status: Proposed

Use to look at and make small changes to a larger object (a case, a task) from a list or a dashboard card, without losing your place. The full detail page is one click away. Builds on DLG-08.

**Where to use it (Adopted):** the list where the object lives opens the full page on click, because there the object is the work itself (Case Management for cases, the task list for tasks). Everywhere else, where the object is background information and the user should stay where they are (dashboard cards, customer card, metering point, other lists), clicking opens the quick view.

1. Clicking the object's ID or title opens a large `Dialog maxWidth="lg" fullWidth`. The link keeps its `href` to the detail page, so Ctrl/Cmd-click and middle-click still open the page in a new tab.
2. Header row: on the left a breadcrumb of where the object belongs, ending with its ID: "Metering / Equipment & access / CM-10207" (`body2`; the path in `text.secondary` with ` / ` between the parts, the ID last as a link to the detail page). A copy icon right after the ID, vertically centred with the text (`ContentCopy` 16px in a small `IconButton`, tooltip "Copy case ID", which changes to "Copied" after a click, as for the metering point ID). The title is not a link: the ID is the one link to the page. On the right: a neutral text button with the icon first, "Open case" (`<Button color="inherit" startIcon={<OpenInNew />} href>`, `text.primary`, the same style as toolbar actions, DG-15), then Close as an icon button with tooltip (BTN-06).
3. Title of the object below the header, as the dialog title (20px / 500).
4. Two columns. Left, wide: description and activity (comments, newest first, with "Add a comment…" on top; Save and Cancel appear when there is text). Right, about `20rem`, framed with `border: 1, borderColor: 'divider'`: the fields that are often changed (status, priority, assignee, due date) as small outlined fields with the label in the outline, then read-only values (label `text.secondary` above value), then created/updated as `caption` in `text.secondary`. Below `md` the columns stack.
5. Each field is saved when it changes. No Save button for the fields. A snackbar confirms it in the past tense ("Status changed to In progress", SNB-03). The list behind the dialog shows the change at once.
6. "Assign to me" as a small text button under the assignee field when the object is not yours.
7. Esc and clicking outside close the dialog. No dialog on top of it (DIA-05).
8. Keep it to what is needed for a quick change. Everything else (attachments, tasks, e-mail, history) lives on the detail page.

When not to use: a small item with a few fields (use a drawer, PAT-3); a process in steps (DLG-07).

---

<!-- file: styleguide/requirements/accessibility.md -->

# Requirements: accessibility (WCAG 2.1 AA)

These are requirements, not style. All new UI must meet them. Use the MUI components as they are and you get most of it for free.

| ID | Requirement | WCAG | Check |
|---|---|---|---|
| A11Y-01 | Text contrast at least 4.5:1; large text (24px, or 18.7px at weight 500+) at least 3:1. | 1.4.3 | Contrast tool on every colour combination in light and dark mode |
| A11Y-02 | Borders, icons and states needed to understand a component: at least 3:1 against the background. | 1.4.11 | Field border, checkbox, focus ring |
| A11Y-03 | Colour is never the only carrier of information (CLR-05). | 1.4.1 | View the screen in greyscale |
| A11Y-04 | Everything can be used with a keyboard, in a logical order, and focus is always visible (the theme's `focus-visible` ring). | 2.1.1, 2.4.7 | Tab through the page without a mouse |
| A11Y-05 | Dialogs and drawers trap focus, Esc closes, focus returns to the button that opened them. (MUI does this; do not override.) | 2.4.3 | – |
| A11Y-06 | Every icon button and field has an accessible name (`aria-label` or `label`). | 4.1.2 | Axe / Lighthouse with no errors |
| A11Y-07 | Information and actions do not depend on hover. A tooltip is an extra, never the only place the information exists. | 1.4.13 | Use on a touch screen |
| A11Y-08 | The page works at 200 % zoom and 400 % reflow (320px width) without losing content. Tables may scroll sideways. | 1.4.4, 1.4.10 | Browser zoom |
| A11Y-09 | Headings in the right order (TYP-04), one `h1` per page, `aria-current="page"` on the last breadcrumb. | 1.3.1 | Heading list in Axe |
| A11Y-10 | Click targets at least 24×24px (AA in WCAG 2.2, recommended). | 2.5.8 | – |
| A11Y-11 | Status messages (snackbar, "Saved") are read out without moving focus. (MUI Snackbar has `role="alert"`.) | 4.1.3 | Screen reader |

## Known contrast failures in today's production palette

Calculated from `palette.ts` (2026-12-02). The UX team must decide on these; do not fix them on individual pages.

| Combination | Contrast | Required | Where it hits |
|---|---|---|---|
| White text on `warning.main` #d66e20 | 3.44:1 | 4.5:1 | `Button variant="contained" color="warning"`, filled `Chip`/`Badge` |
| White text on `info.main` #1986c3 | 4.01:1 | 4.5:1 | Filled info button, chip, badge |
| White text on `success.main` #4f8352 | 4.47:1 | 4.5:1 | Filled success button, chip (just below) |
| `info.main` #1986c3 as text on white | 4.01:1 | 4.5:1 | Info text and icons in light mode |
| Dark mode: `secondary.main` #3a4f5a on #121212 | 2.18:1 | 4.5:1 | Everything with `color="secondary"` in dark mode |
| Dark mode: `error.main` #de1c1c on #121212 | 3.83:1 | 4.5:1 | Error text below fields in dark mode |

Proposal: use `warning.dark`/`info.dark`/`success.dark` as the fill colour (all above 4.5:1 with white text), and define separate `secondary` and `error` colours for dark mode.

---

<!-- file: styleguide/requirements/responsiveness.md -->

# Requirements: responsiveness

These are requirements, not style. IS Suite is desktop first, but must cope with small windows and zoom. Gnist web is mobile first and needs its own patterns (not covered yet).

## Breakpoints (from the production theme)

| Name | From | Typical |
|---|---|---|
| `xs` | 0 | Mobile, heavy zoom |
| `sm` | 768px | Tablet, narrow window |
| `md` | 1024px | Small laptop, split screen |
| `lg` | 1266px | Normal desktop |
| `xl` | 1440px | Large screen |

| ID | Requirement | Status |
|---|---|---|
| RES-01 🔧 | Use `theme.breakpoints.up('md')` / responsive `sx` values (`{ xs: 1, md: 2 }`). Never custom media query numbers. | Adopted |
| RES-02 | No horizontal scrolling of the whole page down to 320px (A11Y-08). Only tables scroll sideways, inside their card. | Adopted |
| RES-03 | Tables on narrow screens: the columns keep their width (DG-02) and the table scrolls sideways. The first column (name/ID) may be pinned. No automatic card view in IS Suite. | Proposed |
| RES-04 | Below `md`: cards that sit side by side are stacked. | Proposed |
| RES-05 | Drawers are `maxWidth: '100vw'` and become full width on small screens. | Adopted |
| RES-06 | Primary action, search and Save are visible at every width. Less important actions move into the ⋮ menu below `sm`. | Proposed (source: WIP draft) |
| RES-07 | Page margins: `px: { xs: 2, md: 3 }`. | Proposed |
| RES-08 | Text can be enlarged to 200 % without anything being cut off. No fixed heights on boxes with text. | Adopted |
| RES-09 | Click targets on touch screens: at least 44×44px below `sm`. | Proposed |

---

<!-- file: theme/theme.ts -->

# Appendix: MUI theme (theme/theme.ts)

```ts
// MUI theme for IS Suite, light and dark mode.
// Mirrors the production theme in is-suite-ui (services/master-ui-v3/src/themes: palette.ts, typography.ts
// and the component overrides that are visible on normal pages). Values are documented in
// ../styleguide/tokens.json. Change both together.
//
// Usage (React + MUI 9):
//   import { ThemeProvider, CssBaseline } from '@mui/material';
//   import { makeTheme } from './theme';
//   <ThemeProvider theme={makeTheme('light')}><CssBaseline /><App /></ThemeProvider>
//
// Font: Roboto 400 and 500, e.g. `npm i @fontsource/roboto` and
//   import '@fontsource/roboto/400.css'; import '@fontsource/roboto/500.css';
// MUI X DataGrid styling types (remove this line and MuiDataGrid below if you do not use DataGrid).
import type {} from '@mui/x-data-grid/themeAugmentation';
import type {} from '@mui/x-date-pickers/themeAugmentation';
import type {} from '@mui/x-charts/themeAugmentation';
import { createElement } from 'react';
import CalendarMonthOutlined from '@mui/icons-material/CalendarMonthOutlined';
import { alpha, createTheme, darken, getOverlayAlpha, lighten, type PaletteColor, type Theme } from '@mui/material/styles';

declare module '@mui/material/styles' {
	interface PaletteColor {
		lighter: string;
		darker: string;
	}
	interface SimplePaletteColorOptions {
		lighter?: string;
		darker?: string;
	}
	interface Palette {
		inputBorder: string;
		tableHeader: string;
	}
	interface PaletteOptions {
		inputBorder?: string;
		tableHeader?: string;
	}
	interface TypeBackground {
		card: string;
	}
	interface Theme {
		customShadows: { z1: string };
	}
	interface ThemeOptions {
		customShadows?: { z1: string };
	}
}

// Chart series colours (tokens.json → chart.palette, CHT-01)
export const chartPalette = ['#29688E', '#699B58', '#D99A40', '#8675AD', '#4B9C9C', '#C47856', '#7D8A9E', '#B17A9C'];

export type Mode = 'light' | 'dark';

// Dark palette as in prod (palette.ts): primary #1986c3, error #de1c1c, otherwise MUI's dark defaults.
// Calendar icon in date fields: outlined, 20px, action colour (date-picker.md DTP-02).
const pickerIcon = (props: object) => createElement(CalendarMonthOutlined, { ...props, fontSize: 'small', sx: { color: 'action.active' } });

export function makeTheme(mode: Mode = 'light'): Theme {
	const dark = mode === 'dark';
	const base = createTheme({
		palette: {
			mode,
			primary: dark ? { main: '#1986c3', contrastText: '#000000' } : { main: '#0e6498' },
			secondary: { main: '#3a4f5a' },
			error: { main: dark ? '#de1c1c' : '#aa2828' },
			warning: { main: '#d66e20' },
			info: { main: '#1986c3' },
			success: { main: '#4f8352' },
		},
	});
	const p = base.palette;
	const extend = (c: PaletteColor) => ({
		...c,
		lighter: dark ? darken(c.main, 0.82) : lighten(c.main, 0.9),
		darker: darken(c.main, 0.7),
	});
	const tableHeader = p.action.hover;
	// Card surface: production MainCard is elevation 1 in dark mode, so MUI lays a 5 % white overlay on
	// background.paper (#121212 → #1e1e1e) on a #121212 page. Light mode: white as before.
	const card = dark ? lighten(p.background.paper, getOverlayAlpha(1)) : p.background.paper;
	const z1 = dark
		? '0px 1px 1px rgb(0 0 0 / 14%), 0px 2px 1px rgb(0 0 0 / 12%), 0px 1px 3px rgb(0 0 0 / 20%)'
		: `0px 1px 4px ${alpha(p.common.black, 0.08)}`;

	const t = createTheme(base, {
		customShadows: { z1 },
		palette: {
			primary: extend(p.primary),
			secondary: extend(p.secondary),
			error: extend(p.error),
			warning: extend(p.warning),
			info: extend(p.info),
			success: extend(p.success),
			inputBorder: alpha(dark ? p.common.white : p.common.black, 0.23),
			tableHeader,
			DataGrid: { headerBg: tableHeader },
			background: { card },
		},
		breakpoints: { values: { xs: 0, sm: 768, md: 1024, lg: 1266, xl: 1440 } },
		typography: {
			htmlFontSize: 16,
			fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
			fontSize: 14,
			fontWeightLight: 300,
			fontWeightRegular: 400,
			fontWeightMedium: 500,
			fontWeightBold: 700,
			// Card/panel/drawer title (TYP-06, tokens typography.h4). Rest of the heading scale is not in the theme yet.
			h4: { fontSize: '1rem', lineHeight: 1.5, fontWeight: 500, letterSpacing: 0 },
		},
	});

	const colors = ['primary', 'secondary', 'error', 'success', 'info', 'warning'] as const;
	const focus = (c: (typeof colors)[number]) => ({
		'&:focus-visible': { outline: `2px solid ${t.palette[c].dark}`, outlineOffset: 2 },
	});

	// Floating surfaces (menu, Select, Autocomplete, date picker, popover): MUI elevation 8 (the MUI default),
	// so they stand apart from the page (CLR-08).
	const floating = { boxShadow: t.shadows[8] };
	t.components = {
		// Chart series colours: the IS Suite palette, same in light and dark mode (CHT-01)
		MuiChartsDataProvider: { defaultProps: { colors: chartPalette } },
		MuiButtonBase: { defaultProps: { disableRipple: true } },
		MuiButton: {
			defaultProps: { disableElevation: true },
			styleOverrides: {
				root: {
					fontWeight: 400,
					textTransform: 'none',
					variants: colors.flatMap((c) => [
						{ props: { variant: 'contained', color: c }, style: { '&:hover': { backgroundColor: t.palette[c].dark }, ...focus(c) } },
						{ props: { variant: 'outlined', color: c }, style: { borderColor: t.palette[c].main, '&:hover': { color: t.palette[c].dark, backgroundColor: 'transparent', borderColor: t.palette[c].dark }, ...focus(c) } },
						{ props: { variant: 'text', color: c }, style: { '&:hover': { color: t.palette[c].dark, backgroundColor: t.palette[c].lighter }, ...focus(c) } },
					]),
				},
				contained: { '&.Mui-disabled': { backgroundColor: t.palette.action.disabledBackground } },
				outlined: { '&.Mui-disabled': { backgroundColor: t.palette.action.disabledBackground } },
				startIcon: { '&>*:nth-of-type(1)': { fontSize: 'inherit' } },
				endIcon: { '&>*:nth-of-type(1)': { fontSize: 'inherit' } },
			},
		},
		MuiIconButton: { styleOverrides: { root: { borderRadius: 4 } } },
		MuiCheckbox: {
			styleOverrides: {
				root: { borderRadius: 0, color: t.palette.primary.main },
				colorPrimary: {
					'&:hover': { backgroundColor: t.palette.primary.lighter, color: t.palette.primary.main },
					'&.Mui-focusVisible': { outline: `2px solid ${t.palette.primary.dark}`, outlineOffset: -4 },
				},
			},
		},
		MuiSwitch: {
			styleOverrides: {
				track: { opacity: 1, backgroundColor: t.palette.primary.main, boxSizing: 'border-box', '.MuiSwitch-switchBase:not(.Mui-checked) + &': { backgroundColor: t.palette.grey[600] } },
				thumb: { borderRadius: '50%', transition: t.transitions.create(['width'], { duration: 200 }) },
				switchBase: {
					color: t.palette.common.white,
					'&.Mui-checked': { color: t.palette.common.white, '& + .MuiSwitch-track': { opacity: 1 }, '&.Mui-disabled': { color: t.palette.background.paper } },
					'&.Mui-disabled': { color: t.palette.background.paper, '+.MuiSwitch-track': { opacity: 0.3 } },
				},
				root: {
					color: t.palette.text.primary, padding: 0, margin: 8, display: 'flex',
					'& ~ .MuiFormControlLabel-label': { margin: 6 },
					width: 44, height: 22,
					'& .MuiSwitch-switchBase': { padding: 3, '&.Mui-checked': { transform: 'translateX(22px)' } },
					'& .MuiSwitch-thumb': { width: 16, height: 16 },
					'& .MuiSwitch-track': { borderRadius: 16 },
				},
				sizeSmall: {
					width: 28, height: 16,
					'& .MuiSwitch-switchBase': { padding: 3, '&.Mui-checked': { transform: 'translateX(12px)' } },
					'& .MuiSwitch-thumb': { width: 10, height: 10 },
					'& .MuiSwitch-track': { borderRadius: 8 },
				},
			},
		},
		MuiChip: { styleOverrides: { root: { borderRadius: 4, '&:active': { boxShadow: 'none' } } } },
		MuiTooltip: { styleOverrides: { tooltip: { color: t.palette.background.paper } } },
		MuiListItemButton: { styleOverrides: { root: { '&.Mui-selected': { color: t.palette.primary.main, '& .MuiListItemIcon-root': { color: t.palette.primary.main } } } } },
		MuiMenuItem: { styleOverrides: { root: { fontSize: t.typography.body2.fontSize, '& .MuiListItemText-primary': { fontSize: 'inherit' } } } },
		MuiPopover: { styleOverrides: { paper: floating } },
		MuiLink: { defaultProps: { underline: 'hover' } },
		MuiInputBase: { styleOverrides: { root: { fontSize: t.typography.body2.fontSize } } },
		MuiOutlinedInput: {
			styleOverrides: {
				input: { padding: '10.5px 14px 10.5px 12px' },
				notchedOutline: { fontSize: t.typography.body1.fontSize, borderColor: t.palette.inputBorder },
				root: {
					'&:hover .MuiOutlinedInput-notchedOutline': { borderColor: t.palette.primary.light },
					'&.Mui-focused .MuiOutlinedInput-notchedOutline': { border: `1px solid ${t.palette.primary.light}` },
					'&.Mui-error:hover .MuiOutlinedInput-notchedOutline': { borderColor: t.palette.error.light },
					'&.Mui-error.Mui-focused .MuiOutlinedInput-notchedOutline': { border: `1px solid ${t.palette.error.light}` },
					'& .MuiInputBase-inputSizeSmall': { padding: '7.5px 8px 7.5px 12px' },
					'& .MuiInputBase-inputMultiline': { padding: 0 },
				},
			},
		},
		// Date fields (MUI X pickers, DTP-*): same border and height as other fields, quiet outlined icon,
		// DD.MM.YYYY and DD.MM.YYYY HH:mm without seconds.
		MuiPickersPopper: { styleOverrides: { paper: floating } },
		MuiPickersInputBase: { styleOverrides: { root: { fontSize: t.typography.body2.fontSize } } },
		MuiPickersOutlinedInput: {
			styleOverrides: {
				root: {
					paddingLeft: 12,
					'& .MuiPickersOutlinedInput-notchedOutline': { borderColor: t.palette.inputBorder },
					'&:hover .MuiPickersOutlinedInput-notchedOutline': { borderColor: t.palette.primary.light },
					'&.Mui-focused .MuiPickersOutlinedInput-notchedOutline': { borderWidth: 1, borderColor: t.palette.primary.light },
					'&.Mui-error:hover .MuiPickersOutlinedInput-notchedOutline': { borderColor: t.palette.error.light },
					'&.Mui-error.Mui-focused .MuiPickersOutlinedInput-notchedOutline': { borderWidth: 1, borderColor: t.palette.error.light },
				},
				notchedOutline: { fontSize: t.typography.body1.fontSize },
				sectionsContainer: { padding: '10.5px 0' },
				inputSizeSmall: { '& .MuiPickersSectionList-root': { padding: '7.5px 0' } },
			},
		},
		MuiDatePicker: { defaultProps: { format: 'DD.MM.YYYY', slots: { openPickerIcon: pickerIcon } } },
		MuiDateTimePicker: { defaultProps: { format: 'DD.MM.YYYY HH:mm', ampm: false, slots: { openPickerIcon: pickerIcon } } },
		MuiInputLabel: {
			styleOverrides: {
				root: { color: t.palette.text.secondary, '&:not(.MuiInputLabel-shrink)': { fontSize: t.typography.body2.fontSize } },
				outlined: {
					lineHeight: '0.8em',
					'&.MuiInputLabel-sizeSmall': { lineHeight: '1em' },
					'&.MuiInputLabel-shrink': { background: 'transparent', padding: '0 8px', marginLeft: -6, lineHeight: '1.4375em' },
				},
			},
		},
		MuiAutocomplete: {
			styleOverrides: {
				root: { '& .MuiOutlinedInput-root': { padding: '3px 9px' }, '& .MuiButtonBase-root': { color: t.palette.text.primary } },
				option: { fontSize: t.typography.body2.fontSize },
				paper: floating,
				popupIndicator: { width: 'auto', height: 'auto' },
				clearIndicator: { width: 'auto', height: 'auto' },
			},
		},
		MuiTab: {
			styleOverrides: {
				root: {
					minHeight: 46, color: t.palette.text.primary, borderRadius: 4,
					'&:hover': { backgroundColor: alpha(t.palette.primary.main, t.palette.action.hoverOpacity), color: t.palette.primary.main },
					'&:focus-visible': { borderRadius: 4, outline: `2px solid ${t.palette.primary.main}`, outlineOffset: -3 },
				},
			},
		},
		MuiTabs: { styleOverrides: { vertical: { overflow: 'visible' } } },
		MuiDialog: { styleOverrides: { root: { '& .MuiBackdrop-root': { backgroundColor: alpha('#000', 0.7) } } } },
		MuiDialogTitle: { styleOverrides: { root: { fontSize: t.typography.h6.fontSize, fontWeight: 500 } } },
		MuiDialogContentText: { styleOverrides: { root: { fontSize: t.typography.body2.fontSize, color: t.palette.text.primary } } },
		MuiTypography: { styleOverrides: { gutterBottom: { marginBottom: 12 } } },
		MuiDataGrid: {
			styleOverrides: {
				root: {
					'--DataGrid-rowBorderColor': t.palette.divider,
					borderColor: t.palette.divider,
					fontSize: t.typography.body2.fontSize,
					'& .MuiDataGrid-topContainer': { backgroundColor: t.palette.background.card },
					'& .MuiDataGrid-withBorderColor': { borderColor: t.palette.divider },
				},
			},
		},
	};
	return t;
}

// Card as MainCard in IS Suite: 1px border in divider colour, radius 4. Light mode: white, no shadow.
// Dark mode: a lighter surface than the page (background.card, elevation 1) and shadow z1, as MainCard does.
export const cardSx = {
	border: 1, borderColor: 'divider', borderRadius: 1, bgcolor: 'background.card', minWidth: 0,
	boxShadow: (t: Theme) => (t.palette.mode === 'dark' ? t.customShadows.z1 : 'none'),
} as const;

// MUI X DataGrid inside a card: the card is the frame (dataGridInMainCardSx in prod).
export const gridInCardSx = { border: 0, borderRadius: 0, '--DataGrid-t-color-background-base': 'transparent', backgroundColor: 'transparent' } as const;
```
