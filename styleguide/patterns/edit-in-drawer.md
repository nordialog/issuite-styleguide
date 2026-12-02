# Pattern: view and edit in a drawer (PAT-3)

Use to view or change one item without leaving the list.

1. Clicking a row or "Add …" opens a `Drawer` from the right (DRW-01).
2. View first: values as text. "Edit" (text button or icon button) makes the fields editable, or the drawer opens straight into editing when creating.
3. Fixed button row at the bottom: Cancel, primary (DRW-04).
4. Saving: `loading` on the button, the drawer closes, snackbar "User registered", the list shows the change.
5. Errors: field errors below the field (FRM-07), other errors in an `Alert` at the top of the drawer. The drawer stays open.

See [dialog-drawer](../components/dialog-drawer.md) for the code.
