# Empty, loading, error and no access

Principle: the user always knows whether something is loading, whether it is empty, and why. One indicator at a time.

## Empty

| ID | Rule | Status |
|---|---|---|
| STA-01 | The text says what is missing *in this context*, not "No rows". Pattern: "No [things] [context]." Example: "No cases assigned to you." | Proposed (source: WIP draft) |
| STA-02 | Tell an empty table from an empty search: `noRowsLabel` ("No users yet.") and `noResultsOverlayLabel` ("No users match the search."). | Adopted |
| STA-03 | If the user can fix the emptiness, say how in the same sentence or with one text button: "No members yet. Add people above." | Adopted |
| STA-04 | No illustrations or large icons in empty states. | Adopted |
| STA-05 | Empty page (not a table): `<Typography variant="bodyLarge" color="text.secondary">`, left-aligned where the content would have been. | Proposed |

## Loading

| ID | Rule | Status |
|---|---|---|
| STA-10 | Table: skeleton via DataGrid `loading` (DG-10). | Proposed (source: WIP draft) |
| STA-11 | A card or panel that fetches data: `<Skeleton variant="rounded">` at the height of the content. | Proposed |
| STA-12 🔧 | The loading indicator is `<LinearProgress />` (indeterminate), at the top of the area that is loading (page, card, drawer). No `CircularProgress` in new code. Exception: `loading` on a `Button` (BTN-13), which MUI draws itself. | Adopted |
| STA-13 | A button waiting for a response: `loading` on the button (BTN-13). | Adopted |
| STA-14 | Never more than one loading indicator for the same content (no spinner on top of a skeleton). | Proposed (source: WIP draft) |
| STA-15 | Show no indicator until 300 ms have passed, so fast responses do not flicker. | Proposed |

> Decision 2026-12-02 (GUI/UX team): linear is the new indicator. Production uses `CircularProgress` in about 90 places today; those are to be replaced over time. Lint candidate: forbid importing `CircularProgress` in new files.

## Error

| ID | Rule | Status |
|---|---|---|
| STA-20 | Loading failed: `<Alert severity="error">` where the content should have been, saying what failed, with a "Try again" button (`action`). See [alert-snackbar](alert-snackbar.md). | Proposed |
| STA-21 | Error text says what the user can do, not technical codes. A code/ID can go in `bodySmall` below. | Proposed |

## No access

| ID | Rule | Status |
|---|---|---|
| STA-30 | The page is shown with the normal shell (menu, breadcrumbs). The content is an `h1` title "No access", one sentence on why and who can give access, and one "Go to Home" button (`variant="contained"`). | Proposed (source: WIP draft) |
| STA-31 | Part of a page without access: hide the part completely if the user gains nothing from knowing it exists; otherwise show "No access" in `text.secondary` where the content would have been. | Proposed |

```jsx
// Right: no access
<Stack spacing={2} sx={{ maxWidth: 480 }}>
  <Typography variant="h1">No access</Typography>
  <Typography variant="bodyMedium">You don't have access to Price models. Ask an administrator in your organisation.</Typography>
  <Box><Button variant="contained" component={RouterLink} to="/">Go to Home</Button></Box>
</Stack>

// Wrong: empty state
localeText={{ noRowsLabel: 'No rows' }}
<Box sx={{ textAlign: 'center' }}><InboxIcon sx={{ fontSize: 96 }} /><Typography>Nothing here!</Typography></Box>
```
