# Pattern: remove with Undo (PAT-4)

Use when something is taken out of a list, group or link and can be put back (Remove, Archive). Replaces a confirmation dialog.

1. One click on "Remove" (text button in the row or item in ⋮) removes at once.
2. Snackbar (SNB-01, SNB-05, SNB-08): "Anna Berg removed from Data analysts" with `Undo`, `autoHideDuration={6000}`.
3. Undo puts the item back in the same place.
4. No dialog. Confirmation (DLG-04) only for a Delete that cannot be undone.

```jsx
const remove = (row) => {
  setRows((r) => r.filter((x) => x.id !== row.id));
  toast(`${row.name} removed from ${group.name}`, () => setRows((r) => insertAt(r, row, index)));
};

<Snackbar open={open} anchorOrigin={{ vertical: 'top', horizontal: 'right' }} autoHideDuration={undo ? 6000 : 2600}
  onClose={(_e, reason) => reason !== 'clickaway' && setOpen(false)}>
  <Alert severity="success" sx={toastSx} iconMapping={toastIconMapping} onClose={() => setOpen(false)}
    action={undo && <Button color="inherit" size="small" onClick={() => { undo(); setOpen(false); }}>Undo</Button>}>
    {text}
  </Alert>
</Snackbar>
```
