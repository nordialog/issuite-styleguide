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
