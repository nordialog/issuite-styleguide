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
