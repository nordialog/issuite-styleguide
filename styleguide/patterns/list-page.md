# Pattern: list page (PAT-1)

Principle: the same kind of screen looks the same everywhere. Pick the pattern first, then the components.

Use when the main content is a list of things the user searches and opens (users, cases, price models).

1. Breadcrumbs (BRC-01).
2. Page title `h1` (TYP-05). The main action is not here but in the table toolbar (DG-15).
3. Tabs (`<Tabs>`) if the page has several lists, with a full-width divider underneath ([tabs](../components/tabs.md)). No more than five tabs.
4. One card with the DataGrid. Its toolbar is inside the card, above the column headers (DG-15): quick filters on the left; the add action ("New case", text button with +), Columns, Filters, Density, Export, Search and ⋮ on the right.
5. No search field, main button or card title above the table (DG-07, DG-16). Filters via the DataGrid panel (DG-05).
6. DataGrid that fills the height (DG-03).
7. Clicking a row opens details in a drawer ([edit-in-drawer](edit-in-drawer.md)) or a [detail page](detail-page.md).

```
┌ Home / Case Management ───────────────────────────────────────────────┐
│ Case Management                                                       │
│ Cases | Tasks                                                         │
│ ───────────────────────────────────────────────────────────────────── │
│ ┌───────────────────────────────────────────────────────────────────┐ │
│ │ [My cases 15|Metering 11|All]   + New case  ▥  ≡  ⇅  ⤓  🔍  ⋮     │ │
│ │ Case ──── Title ─────────── Status ──── Priority ──── Team        │ │
│ │ …                                                                 │ │
│ │                                                             footer│ │
│ └───────────────────────────────────────────────────────────────────┘ │
└───────────────────────────────────────────────────────────────────────┘
```

Check: everything for the table is in its toolbar; nothing above the table but breadcrumbs, title and tabs; no custom filter fields.
