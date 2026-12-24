# Tables (MUI X DataGrid)

Principle: the table is the workspace on list pages. It fills the height, the columns fit their content, and the tools are the ones MUI provides.

Applies to `DataGridPremium` from `@mui/x-data-grid-premium`: IS Suite has an MUI X Premium licence, as in production. In a mockup without a licence key the Premium grid shows a watermark; that is fine. Small, fixed listings (under 10 rows, no sorting) can use `<Table size="small">`.

| ID | Rule | Status |
|---|---|---|
| DG-01 | `density="compact"`. There is no density button in the toolbar: all tables use compact. | Adopted |
| DG-02 | **Readability first: columns sit together at the left.** Every column has a fixed `width` that fits its content, and spare space on a wide screen stays empty to the right of the last column. Never stretch a column just to fill the table: a wide gap makes it hard to follow a row. Exception, use judgement: one column whose text really is long (description, comment, reason) may have `flex: 1`, with a `minWidth` and a `maxWidth` close to the longest normal text. | Adopted |
| DG-03 | The table fills the window height down to the bottom (at least 320px) and the page itself does not scroll. Use the shared `useFillHeight` hook. | Adopted |
| DG-04 | The footer depends on data volume and query cost, decided by the developer per table. **Small or cheap data:** show all rows, no pagination; the footer shows only the count on the right: "78 users", with a filter "2 of 78 users" (`CountFooter`). **Large data** (thousands or millions of hits) **or expensive queries:** MUI pagination with "Rows per page", server-side (`paginationMode="server"`, `rowCount`). Rule of thumb in mockups: under 100 rows, show all; over 100, paginate. | Adopted |
| DG-05 | Use the built-in column menu (⋮ in the column header) and filter panel. No custom filter fields above the table. Search is the toolbar's quick filter (DG-15). | Adopted |
| DG-06 | A DataGrid in a card has no border of its own: the card is the frame (`gridInCardSx`). | Adopted |
| DG-07 | A list page has no page title (`h1`) and no card title when the breadcrumbs and/or tabs already name the list; the toolbar is the top of the card. When a title is needed (several tables on one page): `<Typography variant="h4">` above the toolbar. | Adopted |
| DG-08 | Empty cells: `–` in `text.secondary` (EMP-01). | Adopted |
| DG-09 | An empty table and an empty search each have their own specific text via `localeText` (see [states](states.md)). | Adopted |
| DG-10 | Loading: `loading` on the DataGrid with `slotProps={{ loadingOverlay: { variant: 'skeleton', noRowsVariant: 'skeleton' } }}`. | Proposed (source: WIP draft) |
| DG-11 | Clicking a row opens details (drawer or page). `disableRowSelectionOnClick`. Checkboxes only when there are bulk actions. | Adopted |
| DG-12 | Actions per row: one visible icon button or one ⋮ menu in the last column. Never more than one icon button. | Proposed |
| DG-13 | Numbers are right-aligned (`type: 'number'`), dates formatted `dd.MM.yyyy`. Relative time ("3 days ago") only for the last two weeks, with the exact date in a tooltip. | Adopted |
| DG-14 | Long text does not wrap: one line with an ellipsis and the full text in `title`. | Adopted |
| DG-15 | **Toolbar inside the table card**, above the column headers (`showToolbar` + `slots={{ toolbar }}`). Left: optional quick filters as a `ToggleButtonGroup size="small"` with counts ("My cases 15"). Right, in this order: the list's main action as a text button with a plus (`<Button color="inherit" startIcon={<Add />} sx={{ color: 'text.primary' }}>New case</Button>`), then the standard icon buttons Refresh (when the data can change while the page is open), Columns, Filters, Export, Search, then ⋮ for other actions (BTN-07). Action buttons (text buttons such as the add action or a link like "Import errors" with a fitting icon) always sit to the left of the standard icons, never after them. They are neutral text buttons (`color="inherit"`, text in `text.primary`, grey hover background), never blue (`color="primary"`) or contained. Every icon button has a tooltip. In a table that is edited in place, the edit actions go at the left instead (DG-22). As in production (Case Management). | Adopted |
| DG-16 | Search is the toolbar's quick filter: a search icon that expands into a field (`QuickFilter`). No search field and no primary button above or outside the table. The add action in the toolbar is a text button, not `contained` (exception to BTN-01 for list pages). | Adopted |
| DG-17 | Important tables (work lists, large data sets) let the user save their own layout: which columns are shown, their order and width. The toolbar's ⋮ (last, at the far right) has **Save layout** and **Reset layout**, in that order. In these tables the user can move columns by drag and drop in the header (column reordering on, never `disableColumnReorder`), so they can choose the order they save, e.g. ID before name. This needs DataGridPro/Premium; the free `DataGrid` cannot reorder columns. Reset goes back to the table's default layout. Small tables and tables in drawers have no saved layout. As in production. | Adopted |
| DG-18 | **Variants of the same list are a segmented quick filter, not tabs.** When the choices show the same kind of rows from the same source (Ongoing / FASIT, My cases / All), put them as a `ToggleButtonGroup size="small" exclusive` at the left of the toolbar (DG-15), styled as segments: a thin frame around the group, normal case text, the selected segment raised (`segmentedSx` below). Size small: text `body2`, the same size as the cells, and the group about as high as the toolbar icon buttons (32px). Columns and the toolbar action may change with the choice. The choice is kept in the URL. Counts in the segments only when they are small and cheap to get; the footer already shows the count. Tabs are for different content (TAB-09). As in production (Case Management). | Adopted |
| DG-33 | **Two segmented quick filters: whose first, then status.** The first decides whose data or which data the list covers (Mine / All). The second divides that selection (Needs a look / Monitored / Ended). Read from left to right, it is a sentence: "Mine that need a look". Counts in the second follow the first: Mine shows 3, All shows 4. | Adopted |
| DG-19 | **Each variant loads once.** With a segmented quick filter (DG-18), each variant fetches its data the first time it is shown, with skeleton rows while it loads (DG-10), and is then kept in memory for the page visit. Switching back is instant, with no new fetch and no skeleton, and the variant keeps its own search, filter, sorting and page. Refresh (the toolbar's first icon, DG-15) loads the current variant again. This matters for slow sources (external systems). | Adopted |
| DG-20 | **Fill the height again whenever the layout above or below changes.** Measuring once on mount (or only on window resize) is not enough: the top menu, breadcrumbs, tabs, web fonts and lazy components load after the page, so a reload with a deep link measures too early and leaves empty space below the table. Measure again when anything on the page changes size (a `ResizeObserver` on `document.body` and on the table's box), on `resize`, on `load` and when `document.fonts.ready` resolves. Subtract what really lies below the table (card frame, padding, footer links) from the layout, so the page never gets a scrollbar, and keep at least the gap token below. Hide the measuring in one shared hook (`useFillHeight`); pages do not write their own. | Adopted |
| DG-21 | When the footer shows when the data was loaded, it follows CRD-26: Refresh icon button with tooltip at the left, then "Updated DD.MM.YYYY HH:mm" (`body2`, `text.secondary`); the count or pagination stays on the right (DG-04). | Adopted |
| DG-22 | **Edit actions at the left, view tools at the right.** In a table whose values are edited in place (edit mode, cell editing), the actions that change data (Edit, Save, Undo, and bulk fixes such as removing a flag) sit at the left of the toolbar, right above the first columns, in a fixed order with Edit first. When users must refresh as part of editing (not everything updates by itself), Refresh may come first in this group, as an exception to DG-21/CRD-26. The view tools (Refresh, Columns, Filters, Export, Search, ⋮) stay at the right (DG-15). On wide screens the user then does not travel to the far right edge for every change. An action that only shows in edit mode keeps its place when hidden (`visibility: hidden`), so Edit and Save never move. Short help text for edit mode goes after the actions and is cut with an ellipsis. The toolbar itself stays above the table. | Adopted |
| DG-23 | **Active filters show a dot on the Filters button.** When one or more filters are set in the filter panel, the Filters icon in the toolbar carries a small blue dot: `<Badge color="primary" variant="dot">` around the icon, driven by `filterCount` from `FilterPanelTrigger` (`render={(props, state) => …}`), as in the MUI X toolbar. With no filter set the icon is neutral, with no dot. The dot shows that rows are hidden even when the filter panel is closed. Quick filter search (DG-16) and segmented quick filters (DG-18) do not count. Tooltip "Filters". GUI/UX team decision. | Adopted |
| DG-24 | **Several filters at once is the standard.** Every DataGrid uses the built-in filter panel with multiple filters (MUI X Premium): "Add filter" and "Remove all" are always there, and the user chooses And/Or between the rows. Do not turn it off per table (`disableMultipleColumnsFiltering`) and do not build a one-filter panel of your own, so the panel is the same in every table. With server-side filtering the API must accept the whole filter model (several items and the And/Or operator). The Filters dot (DG-23) shows while at least one filter is set. GUI/UX team decision. | Adopted |
| DG-25 | **Export is an icon button with a small menu.** The Export icon (`FileDownload`, tooltip "Export") sits in its place in the toolbar between Filters and Search (DG-15) and opens a menu with **Download as CSV** and **Download as Excel** (`ExportCsv`, `ExportExcel` from MUI X Premium, each as a `MenuItem`). It exports the rows as filtered and sorted. Export is never in ⋮ and never a text button. Other output that is not the table itself (account statement, report, letter) stays in ⋮. As in production (Case Management). GUI/UX team decision. | Adopted |
| DG-26 | **Essential columns cannot be hidden.** The column that opens the row (the link to the case, customer or item) and the column that identifies the row have `hideable: false`, so the Columns panel cannot remove them and the user cannot lock themselves out. They can still be moved and resized (DG-17). GUI/UX team decision. | Adopted |
| DG-27 | **Sort only where it makes sense, with a default sort per table.** Columns where sorting means nothing (icons, actions, free-text notes) have `sortable: false`. Every table sets its default sort in `initialState.sorting` (e.g. newest first), so the first view has a clear order. With pagination the sort covers the whole data set, never just the current page: with server-side pagination, sort on the server too (`sortingMode="server"`). GUI/UX team guidelines. | Adopted |
| DG-28 | **Keep the column menu to what the table supports.** Filter only where it makes sense (`filterable: false` elsewhere, like `sortable`, DG-27). Aggregation only on number columns (`aggregable: false` on the rest, or `disableAggregation` when the table has no totals). Row grouping only where the table explicitly supports it (otherwise `disableRowGrouping`); pivoting off (`disablePivoting`) unless supported. Column pinning only where it clearly helps, such as keeping the name visible in a wide table (otherwise `disableColumnPinning`). Hiding essential columns: DG-26. GUI/UX team guidelines. | Adopted |
| DG-29 | **No results offers the way back.** When a search or filter leaves no rows, the overlay says why and has one text button that undoes it: search: "No results for “term”." with **Clear search**; filters: "No results with the current filters." with **Reset filters**; both: "No results for “term” with the current filters." with **Clear search and filters**. Use `slots.noResultsOverlay`. A table that is empty without search or filter uses `noRowsLabel` (STA-01, STA-02). GUI/UX team guidelines. | Adopted |
| DG-30 | **Selected rows and their count are always visible.** When rows can be selected (checkboxes for bulk actions, DG-11), selected rows keep the selected row style and the footer shows the count at the left: "3 selected" (the built-in footer does this; a custom footer adds it, never `hideFooterSelectedRowCount`). The bulk actions in the toolbar act on exactly that selection. GUI/UX team guidelines. | Adopted |
| DG-31 | **Text in the toolbar lines up with the column text below.** A title or result text at the left of the toolbar ("Results for «term»") starts at the same x as the text in the first column. The toolbar has a smaller inner padding than the cells, so give the text `pl: 0.5` (toolbar padding + 0.5 = cell padding). Buttons and segmented quick filters (DG-18) keep their own frame and get no extra padding. GUI/UX team decision. | Adopted |
| DG-32 | **Expand is always a chevron.** Every row that opens to show more below it uses the same icons: `ChevronRight` when closed, `ExpandMore` when open, `fontSize="small"`. This applies to tree data (child rows) and to the detail panel (`slots={{ detailPanelExpandIcon: ChevronRight, detailPanelCollapseIcon: ExpandMore }}`), so users never see MUI's plus and minus. To the user both mean the same: show more under this row. GUI/UX team decision. | Adopted |

```jsx
// Segmented quick filter (DG-18)
const segmentedSx = {
  border: 1, borderColor: 'divider', borderRadius: 2, p: 0.375, gap: 0.25,
  '& .MuiToggleButtonGroup-grouped': { border: 0, borderRadius: 1.5, textTransform: 'none', typography: 'body2', px: 1.25, py: 0.25, color: 'text.secondary' },
  '& .MuiToggleButtonGroup-grouped.Mui-selected': { bgcolor: 'action.selected', color: 'text.primary', boxShadow: 1 },
};

// Two quick filters (DG-33), example from a monitoring list
// Right: whose first, then status. The counts are for Mine
//   [ Mine | All ]  [ Needs a look 3 | Monitored 5 | Ended ]
// Wrong: status first, so it is unclear whose points the counts cover
//   [ Needs a look 3 | Monitored 5 | Ended ]  [ Mine | All ]

// Right: toolbar inside the card (DG-15, DG-16, DG-17)
import {
  DataGridPremium as DataGrid, Toolbar, ToolbarButton, ColumnsPanelTrigger, FilterPanelTrigger, ExportCsv, ExportExcel,
  QuickFilter, QuickFilterTrigger, QuickFilterControl, useGridApiContext,
} from '@mui/x-data-grid-premium';

function GridToolbar({ view, onView, onAdd, onRefresh }) {
  const apiRef = useGridApiContext();
  const [moreEl, setMoreEl] = useState(null); // ⋮ with Save layout / Reset layout (DG-17)
  const [exportEl, setExportEl] = useState(null); // Export menu: CSV / Excel (DG-25)
  // Saved per user; columns, order and widths come from apiRef.current.exportState()
  const saveLayout = () => { saveUserLayout(apiRef.current.exportState().columns); setMoreEl(null); };
  const resetLayout = () => { clearUserLayout(); apiRef.current.restoreState(defaultState); setMoreEl(null); };
  return (
    <Toolbar>
      <ToggleButtonGroup size="small" exclusive value={view} onChange={(e, v) => v && onView(v)} sx={segmentedSx}>
        <ToggleButton value="mine">My cases <Chip size="small" label={15} sx={{ ml: 1 }} /></ToggleButton>
        <ToggleButton value="all">All</ToggleButton>
      </ToggleButtonGroup>
      <Box sx={{ flex: 1 }} />
      <Button color="inherit" startIcon={<Add />} onClick={onAdd} sx={{ color: 'text.primary' }}>New case</Button>
      <Tooltip title="Refresh"><ToolbarButton onClick={onRefresh}><Refresh fontSize="small" /></ToolbarButton></Tooltip>
      <Tooltip title="Columns"><ColumnsPanelTrigger render={<ToolbarButton />}><ViewColumn fontSize="small" /></ColumnsPanelTrigger></Tooltip>
      <Tooltip title="Filters">
        <FilterPanelTrigger render={(props, state) => (
          <ToolbarButton {...props}>
            {/* Blue dot while a filter is active (DG-23) */}
            <Badge color="primary" variant="dot" invisible={state.filterCount === 0}><FilterList fontSize="small" /></Badge>
          </ToolbarButton>
        )} />
      </Tooltip>
      {/* Export: icon button with CSV / Excel (DG-25) */}
      <Tooltip title="Export"><ToolbarButton aria-label="Export" onClick={(e) => setExportEl(e.currentTarget)}><FileDownload fontSize="small" /></ToolbarButton></Tooltip>
      <Menu anchorEl={exportEl} open={!!exportEl} onClose={() => setExportEl(null)}>
        <ExportCsv render={<MenuItem />} onClick={() => setExportEl(null)}>Download as CSV</ExportCsv>
        <ExportExcel render={<MenuItem />} onClick={() => setExportEl(null)}>Download as Excel</ExportExcel>
      </Menu>
      <QuickFilter>
        <QuickFilterTrigger render={<ToolbarButton aria-label="Search" />}><Search fontSize="small" /></QuickFilterTrigger>
        <QuickFilterControl placeholder="Search" />
      </QuickFilter>
      <Tooltip title="More actions"><ToolbarButton aria-label="More actions" onClick={(e) => setMoreEl(e.currentTarget)}><MoreVert fontSize="small" /></ToolbarButton></Tooltip>
      <Menu anchorEl={moreEl} open={!!moreEl} onClose={() => setMoreEl(null)}>
        <MenuItem onClick={saveLayout}>Save layout</MenuItem>
        <MenuItem onClick={resetLayout}>Reset layout</MenuItem>
      </Menu>
    </Toolbar>
  );
}

<Box sx={cardSx}>
  <Box ref={ref} sx={{ height }}>
    <DataGrid
      rows={rows}
      columns={[
        { field: 'id', headerName: 'Case', width: 110, hideable: false }, // opens the case: cannot be hidden (DG-26)
        { field: 'title', headerName: 'Title', width: 280 },
        { field: 'team', headerName: 'Team', width: 160, renderCell: ({ value }) => value || <Dash /> },
      ]}
      showToolbar
      slots={{ toolbar: GridToolbar }}
      slotProps={{ toolbar: { view, onView: setView, onAdd: openNewCase } }}
      density="compact"
      disableRowSelectionOnClick
      localeText={{ noRowsLabel: 'No cases yet.', noResultsOverlayLabel: 'No cases match the search.' }}
      sx={gridInCardSx}
    />
  </Box>
</Box>

// Right: table edited in place: edit actions left, view tools right (DG-22)
<Toolbar>
  <Tooltip title="Edit"><ToolbarButton aria-pressed={editing} onClick={onEdit}><Edit fontSize="small" /></ToolbarButton></Tooltip>
  <Tooltip title="Save changes"><span><ToolbarButton disabled={!changed} onClick={onSave}><Save fontSize="small" /></ToolbarButton></span></Tooltip>
  <Box component="span" sx={{ display: 'contents', '& > span': { visibility: editing ? 'visible' : 'hidden' } }}>
    <Tooltip title="Undo"><span><ToolbarButton disabled={!canUndo} onClick={onUndo}><Undo fontSize="small" /></ToolbarButton></span></Tooltip>
  </Box>
  <Box sx={{ flex: 1 }} />
  {/* Columns, Filters, Export, Search, ⋮ as in the list toolbar above */}
</Toolbar>

// Wrong: Edit, Save and Undo at the far right, next to the view tools (far from the data on wide screens)
<Toolbar>
  <Box sx={{ flex: 1 }} />
  <ToolbarButton onClick={onUndo}><Undo fontSize="small" /></ToolbarButton>
  <ToolbarButton onClick={onEdit}><Edit fontSize="small" /></ToolbarButton>
  <ToolbarButton onClick={onSave}><Save fontSize="small" /></ToolbarButton>
  {/* Columns, Filters, Export, Search, ⋮ */}
</Toolbar>

// Right: large data set, server-side pagination (DG-04)
<DataGrid
  rows={page.rows}
  rowCount={page.total}
  paginationMode="server"
  paginationModel={paginationModel}
  onPaginationModelChange={setPaginationModel}
  pageSizeOptions={[25, 50, 100]}
  …
/>

// Wrong: title, search field and contained button outside the table, stretched columns, pagination options, custom styling
<Typography variant="h4">Active cases</Typography>
<Stack direction="row" justifyContent="space-between">
  <TextField placeholder="Search" />
  <Button variant="contained">New case</Button>
</Stack>
<DataGrid
  rows={rows}
  columns={columns.map((c) => ({ ...c, flex: 1 }))}  // stretches everything
  pageSizeOptions={[10, 25, 50]}                      // pagination on 15 rows (DG-04)
  sx={{ border: '1px solid #ddd', fontSize: 13 }}     // hex and fontSize
/>
```

```jsx
// Right (DG-02): fixed widths, spare space ends up to the right of the last column
{ field: 'address', headerName: 'Address', width: 230 }
// Right: the text really is long, so it may grow, but only as far as it needs
{ field: 'description', headerName: 'Description', flex: 1, minWidth: 260, maxWidth: 560 }

// Wrong: a short text takes all spare space, and the next column ends up far away
{ field: 'address', headerName: 'Address', flex: 1, minWidth: 220 }
```

```jsx
// Fill height (DG-03, DG-20): one shared hook, the page only passes the box around the grid
function spaceBelow(el) { // margin, padding and borders of the parents + siblings below, up to <body>
  const px = (v) => parseFloat(v) || 0;
  let below = px(getComputedStyle(el).marginBottom);
  for (let child = el, p = el.parentElement; p && p !== document.documentElement; child = p, p = p.parentElement) {
    const bottom = child.getBoundingClientRect().bottom;
    for (let s = child.nextElementSibling; s; s = s.nextElementSibling) {
      const cs = getComputedStyle(s), r = s.getBoundingClientRect();
      if (cs.display !== 'none' && !['absolute', 'fixed'].includes(cs.position) && r.height && r.top >= bottom - 1)
        below += r.height + px(cs.marginTop) + px(cs.marginBottom);
    }
    const ps = getComputedStyle(p);
    below += px(ps.paddingBottom) + px(ps.borderBottomWidth) + px(ps.marginBottom);
    if (p === document.body) break;
  }
  return below;
}

export function useFillHeight(ref, { gap = 24, min = 320, enabled = true } = {}) {
  const [height, setHeight] = useState(null);
  useLayoutEffect(() => {
    if (!enabled) return undefined;
    let frame = 0;
    const fit = () => {
      frame = 0;
      const el = ref.current;
      if (!el || el.offsetParent === null) return; // hidden tab: wait
      const top = Math.ceil(el.getBoundingClientRect().top + window.scrollY);
      setHeight(Math.max(min, Math.floor(document.documentElement.clientHeight - top - Math.ceil(Math.max(gap, spaceBelow(el))))));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(fit); };
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    if (ref.current) ro.observe(ref.current);
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule);
    document.fonts?.ready.then(schedule);
    fit();
    return () => { ro.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('resize', schedule); window.removeEventListener('load', schedule); };
  }, [enabled, gap, min]);
  return height;
}

// Right
const ref = useRef(null);
const height = useFillHeight(ref);
<Box ref={ref} sx={{ height: height ?? 480, boxSizing: 'border-box' }}><DataGrid ... /></Box>

// Wrong: measured once, too early on a reload with a deep link
useEffect(() => setHeight(window.innerHeight - ref.current.getBoundingClientRect().top), []);
```

```jsx
// Right: detail panel with the same chevron as tree data (DG-32)
<DataGridPremium
  getDetailPanelContent={({ row }) => <Detail row={row} />}
  getDetailPanelHeight={() => 'auto'}
  slots={{ detailPanelExpandIcon: ChevronRight, detailPanelCollapseIcon: ExpandMore }}
/>

// Wrong: MUI's default plus and minus next to tree data with chevrons
<DataGridPremium getDetailPanelContent={({ row }) => <Detail row={row} />} />
```

## Check before PR

- [ ] `density="compact"`; small data: all rows and the count in the footer; large data: server-side pagination
- [ ] Toolbar inside the card: quick filters left; add action (neutral text button with +, not blue) left of Columns, Filters, Export, Search, ⋮ on the right
- [ ] Table edited in place: Edit, Save, Undo at the left; view tools at the right; nothing moves when edit mode turns on (DG-22)
- [ ] Important tables: ⋮ has Save layout and Reset layout (DG-17)
- [ ] Tables with a saved layout let the user move columns by drag and drop (DG-17)
- [ ] The column that opens or identifies the row has `hideable: false` (DG-26)
- [ ] Meaningless columns have `sortable: false`; the table has a default sort; paginated sorting covers all data (DG-27)
- [ ] Column menu shows only what the table supports: filter, aggregation (numbers only), grouping, pivoting, pinning (DG-28)
- [ ] No results from search/filters has a Clear search / Reset filters button (DG-29)
- [ ] With selectable rows the selected count shows in the footer (DG-30)
- [ ] Toolbar title or result text lines up with the first column's text (`pl: 0.5`, DG-31)
- [ ] Rows that expand (tree data or detail panel) show a chevron, not plus/minus (DG-32)
- [ ] With a filter set, the Filters icon shows a blue dot; with none, no dot (DG-23)
- [ ] Filter panel allows several filters (Add filter, Remove all, And/Or), not turned off per table (DG-24)
- [ ] Export is the Export icon in the toolbar with Download as CSV / Download as Excel, not an item in ⋮ (DG-25)
- [ ] Variants of the same list are a segmented quick filter in the toolbar, not tabs (DG-18)
- [ ] Two quick filters: whose data first, then status, and the counts follow the first (DG-33)
- [ ] Each variant loads once with skeleton rows, is kept when switching, and Refresh reloads it (DG-19)
- [ ] No search field, primary button or redundant title above the table
- [ ] Columns sit together at the left on a wide screen; `flex` only on one long text column, with a `maxWidth` (DG-02)
- [ ] `noRowsLabel` and `noResultsOverlayLabel` are set and specific
- [ ] Empty cells show `–`
- [ ] Full-page table uses the shared `useFillHeight`; reload with a deep link and a late top menu leaves no empty space and no page scrollbar (DG-03, DG-20)
