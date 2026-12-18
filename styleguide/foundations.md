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
