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
