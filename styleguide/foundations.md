# Foundations: using the tokens

Principle: every visual value comes from the MUI theme. The values are in [`tokens.json`](tokens.json). 🔧 = can be enforced with lint.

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

```jsx
// Right
<Typography variant="bodySmall" color="text.secondary">Last changed 24.11.2026</Typography>
<Box sx={{ border: 1, borderColor: 'divider', borderRadius: 1 }}>…</Box>

// Wrong
<Typography sx={{ color: '#777', fontSize: 12 }}>Last changed 24.11.2026</Typography>
<Paper elevation={3}>…</Paper>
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
| ICN-03 | No decorative icons next to headings, menu items or button text. | Adopted |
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
