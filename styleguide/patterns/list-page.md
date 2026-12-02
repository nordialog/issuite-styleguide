# Pattern: list page (PAT-1)

Principle: the same kind of screen looks the same everywhere. Pick the pattern first, then the components.

Use when the main content is a list of things the user searches and opens (users, cases, price models).

1. Breadcrumbs (BRC-01).
2. Page title `h1`. The main action ("Add user", `variant="contained"`) on the right of the same line.
3. Tabs (`<Tabs>`) below the title if the page has several lists, with a full-width divider underneath ([tabs](../components/tabs.md)). No more than five tabs.
4. One search field (`size="small"`, placeholder "Search") above the table on the left. Filters via the DataGrid panel (DG-05).
5. DataGrid that fills the height (DG-03), count in the footer (DG-04).
6. Clicking a row opens details in a drawer ([edit-in-drawer](edit-in-drawer.md)) or a [detail page](detail-page.md).

```
┌ Home / Admin / Users and access ──────────────────────────────┐
│ Users and access                                [Add user]    │
│ Users | Groups | Clients                                      │
│ [Search            ]                                          │
│ ┌ Name ─────── Email ─────────── Groups ────── Last signed in┐│
│ │ …                                                          ││
│ └──────────────────────────────────────────────── 78 users ──┘│
└───────────────────────────────────────────────────────────────┘
```

Check: one primary button, one search field, no custom filter fields, no pagination.
