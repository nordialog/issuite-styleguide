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
