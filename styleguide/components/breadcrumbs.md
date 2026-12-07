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

```jsx
// Right
<Breadcrumbs aria-label="Breadcrumb">
  <Link component={RouterLink} to="/">Home</Link>
  <Typography color="text.primary">Admin</Typography>       {/* group, no page of its own */}
  <Link component={RouterLink} to="/admin/iam">Users and access</Link>
  <Typography color="text.secondary" aria-current="page">Anna Berg</Typography>
</Breadcrumbs>

// Wrong: last crumb is a link, custom colour, decorative icon
<Breadcrumbs>
  <Link href="/"><HomeIcon /> Home</Link>
  <Link href="/admin/iam/anna" sx={{ color: '#0e6498', fontWeight: 700 }}>Anna Berg</Link>
</Breadcrumbs>
```
