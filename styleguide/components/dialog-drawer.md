# Dialog and drawer

Principle: a drawer for viewing, creating and editing without losing the list. A dialog interrupts, so keep it for confirmations and for larger things that take over the task. When in doubt, use a drawer.

## Which one

| ID | Need | Component | Status |
|---|---|---|---|
| DLG-01 | View details of, or edit, an item from a list | `<Drawer anchor="right">` | Adopted |
| DLG-02 | Create something with more than two fields | `<Drawer anchor="right">` | Adopted |
| DLG-03 | Create or edit with one or two fields (give a name, change a start and end time) | `<Drawer anchor="right">`, same as DLG-02, so small and large forms look alike | Proposed (on trial, replaces the earlier dialog rule) |
| DLG-04 | Confirm an action that cannot be undone (Delete) | `<Dialog maxWidth="xs">` | Adopted |
| DLG-05 | Confirmation after an action | `<Snackbar>` ([alert-snackbar](alert-snackbar.md)) | Adopted |
| DLG-06 | An action that can be undone (Remove, Archive) | No dialog. `<Snackbar>` with Undo | Adopted |
| DLG-07 | A process in several steps | Own page or full-width view with `<Stepper>`, not a dialog | Proposed |
| DLG-08 | Open a larger, self-contained object in the middle of another task, where the user should come back to where they were (open a case from inside a customer view) | Large `<Dialog maxWidth="lg" fullWidth>` | Proposed (judgment call: use it when a drawer would be too narrow for the object). See [quick view](../patterns/quick-view.md) (PAT-8) |
| DLG-09 | Confirm an action with large consequences outside the page that the user cannot pull back, even if it is not a Delete: sending values to billing that recalculates and can change invoices, sending to an external party, a bulk change to many items. Only these; ordinary saves and sends get no dialog. The text names the consequence and the scope (how many, which period), and the primary button repeats the verb (DIA-01 to DIA-03), without `color="error"`. | `<Dialog maxWidth="xs">` | Adopted |

## Drawer

| ID | Rule | Status |
|---|---|---|
| DRW-01 | Right side. Width `32rem` for a form, `36rem` for details with tables. `maxWidth: '100vw'`. | Adopted |
| DRW-02 | Header: title `variant="h4"` on the left, close button (`IconButton` with `Close`, `aria-label="Close"`) on the right. | Adopted |
| DRW-03 | Content: `px: 3, pt: 2, pb: 3`, scrolls on its own (`overflowY: 'auto'`). Header and button row stay fixed. | Adopted |
| DRW-04 | Button row at the bottom: right-aligned, `borderTop: 1, borderColor: 'divider'`, `px: 3, py: 1.5`, Cancel then primary (BTN-10). | Adopted |
| DRW-05 | A drawer that only shows (no editing) has no button row. Editing is opened with a text or icon button in the content. | Proposed |
| DRW-06 | Esc and clicking outside close it. If the drawer has unsaved changes, ask first (a DLG-04 dialog: "Discard changes?"). | Proposed |

```jsx
<Drawer anchor="right" open={open} onClose={onClose}
  slotProps={{ paper: { sx: { width: '32rem', maxWidth: '100vw', display: 'flex', flexDirection: 'column' } } }}>
  <Box sx={{ display: 'flex', alignItems: 'center', px: 3, py: 1.5 }}>
    <Typography variant="h4" component="h2" sx={{ flex: 1 }}>Register user</Typography>
    <Tooltip title="Close"><IconButton aria-label="Close" onClick={onClose}><Close /></IconButton></Tooltip>
  </Box>
  <Box component="form" onSubmit={submit} sx={{ px: 3, pt: 2, pb: 3, display: 'flex', flexDirection: 'column', gap: 2, flex: 1, overflowY: 'auto' }}>
    …
  </Box>
  <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, px: 3, py: 1.5, borderTop: 1, borderColor: 'divider' }}>
    <Button onClick={onClose}>Cancel</Button>
    <Button variant="contained" onClick={submit} loading={busy}>Register</Button>
  </Box>
</Drawer>
```

## Dialog

| ID | Rule | Status |
|---|---|---|
| DIA-01 | The title is a question or an action that names the object: "Delete group "Data analysts"?" | Adopted |
| DIA-02 | The text states the consequence in one or two sentences: "12 members lose access. This cannot be undone." | Adopted |
| DIA-03 | The primary button repeats the verb from the title ("Delete"), never "OK"/"Yes". Destructive: `color="error"`. | Adopted |
| DIA-04 | `DialogActions sx={{ px: 3, pb: 2 }}`, Cancel then primary. | Adopted |
| DIA-05 | No dialog on top of a dialog. No dialog just to show details of an item or to edit a few fields (use a drawer, DLG-01, DLG-03). | Adopted |

```jsx
// Right
<Dialog open onClose={onClose} maxWidth="xs" fullWidth>
  <DialogTitle>Delete group "Data analysts"?</DialogTitle>
  <DialogContent><DialogContentText>12 members lose access. This cannot be undone.</DialogContentText></DialogContent>
  <DialogActions sx={{ px: 3, pb: 2 }}>
    <Button onClick={onClose}>Cancel</Button>
    <Button variant="contained" color="error" onClick={confirm}>Delete</Button>
  </DialogActions>
</Dialog>

// Wrong
<DialogTitle>Are you sure?</DialogTitle>
<DialogActions><Button>No</Button><Button>Yes</Button></DialogActions>
```

```jsx
// Right (DLG-09): names the consequence and the scope, the button repeats the verb
<Dialog open onClose={onClose} maxWidth="xs" fullWidth>
  <DialogTitle>Send to billing?</DialogTitle>
  <DialogContent><DialogContentText>New values for 120 metering points go to billing for 01.11.2026 – 30.11.2026. Billing recalculates, and invoices can change.</DialogContentText></DialogContent>
  <DialogActions sx={{ px: 3, pb: 2 }}>
    <Button onClick={onClose}>Cancel</Button>
    <Button variant="contained" onClick={send}>Send</Button>
  </DialogActions>
</Dialog>

// Wrong: a send that changes invoices starts at once, with no confirmation
<Button variant="contained" onClick={send}>Send</Button>
```

## Check before PR

- [ ] Create and edit forms open in a drawer, also with one or two fields
- [ ] No dialog for Remove/Archive (use Undo)
- [ ] Actions with large consequences outside the page (billing, external parties, bulk) are confirmed in a dialog that names the scope (DLG-09)
- [ ] The dialog title names the object; the primary button repeats the verb
- [ ] Drawer: title h4, close button with `aria-label`, fixed button row
