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
