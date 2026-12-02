# Tables (MUI X DataGrid)

Principle: the table is the workspace on list pages. It fills the height, the columns fit their content, and the tools are the ones MUI provides.

Applies to `@mui/x-data-grid` (the MIT version). Small, fixed listings (under 10 rows, no sorting) can use `<Table size="small">`.

| ID | Rule | Status |
|---|---|---|
| DG-01 | `density="compact"`. | Adopted |
| DG-02 | Columns have a fixed `width` that fits the content. Not `flex` on every column. One long text column may have `flex: 1` with a `minWidth`. | Adopted |
| DG-03 | The table fills the window height down to the bottom (at least 320px) and the page itself does not scroll. Use the shared `useFillHeight` hook. | Adopted |
| DG-04 | No pagination controls. The count is shown in the footer on the right: "78 users", with a filter "2 of 78 users" (`CountFooter`). | Adopted |
| DG-05 | Use the built-in column menu (⋮ in the column header) and filter panel. No custom filter fields above the table, except one search field. | Adopted |
| DG-06 | A DataGrid in a card has no border of its own: the card is the frame (`gridInCardSx`). | Adopted |
| DG-07 | Title above the table: `<Typography variant="h4">`. | Proposed for production |
| DG-08 | Empty cells: `–` in `text.secondary` (EMP-01). | Adopted |
| DG-09 | An empty table and an empty search each have their own specific text via `localeText` (see [states](states.md)). | Adopted |
| DG-10 | Loading: `loading` on the DataGrid with `slotProps={{ loadingOverlay: { variant: 'skeleton', noRowsVariant: 'skeleton' } }}`. | Proposed (source: WIP draft) |
| DG-11 | Clicking a row opens details (drawer or page). `disableRowSelectionOnClick`. Checkboxes only when there are bulk actions. | Adopted |
| DG-12 | Actions per row: one visible icon button or one ⋮ menu in the last column. Never more than one icon button. | Proposed |
| DG-13 | Numbers are right-aligned (`type: 'number'`), dates formatted `dd.MM.yyyy`. Relative time ("3 days ago") only for the last two weeks, with the exact date in a tooltip. | Adopted |
| DG-14 | Long text does not wrap: one line with an ellipsis and the full text in `title`. | Adopted |

```jsx
// Right
<Box sx={cardSx}>
  <Typography variant="h4" component="h2" sx={{ p: 2 }}>Users</Typography>
  <Box ref={ref} sx={{ height }}>
    <DataGrid
      rows={rows}
      columns={[
        { field: 'name', headerName: 'Name', width: 220 },
        { field: 'email', headerName: 'Email', width: 250 },
        { field: 'groups', headerName: 'Groups', width: 260, renderCell: ({ value }) => value || <Dash /> },
      ]}
      {...gridDefaults('user')}
      localeText={{ noRowsLabel: 'No users yet.', noResultsOverlayLabel: 'No users match the search.' }}
      sx={gridInCardSx}
    />
  </Box>
</Box>

// Wrong
<DataGrid
  rows={rows}
  columns={columns.map((c) => ({ ...c, flex: 1 }))}  // stretches everything
  pageSizeOptions={[10, 25, 50]}                      // pagination
  sx={{ border: '1px solid #ddd', fontSize: 13 }}     // hex and fontSize
/>
```

## Check before PR

- [ ] `density="compact"`, no pagination, count in the footer
- [ ] No `flex: 1` on more than one column
- [ ] `noRowsLabel` and `noResultsOverlayLabel` are set and specific
- [ ] Empty cells show `–`
