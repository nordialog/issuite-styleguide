# Pattern: view and edit in a drawer (PAT-3)

Use to view or change one item without leaving the list.

1. Clicking a row or "Add …" opens a `Drawer` from the right (DRW-01).
2. View first: values as text. "Edit" (text button or icon button) makes the fields editable, or the drawer opens straight into editing when creating.
3. Fixed button row at the bottom: Cancel, primary (DRW-04).
4. Saving: `loading` on the button, the drawer closes, snackbar "User registered", the list shows the change.
5. Errors: field errors below the field (FRM-07), other errors in an `Alert` at the top of the drawer. The drawer stays open.

See [dialog-drawer](../components/dialog-drawer.md) for the code.

## Edit an item in one place only (PAT-3-01, Adopted)

An item is edited only in its own list. When it shows up inside another item, for example a user in a group's member list, its name is a link to the item in its own list (opens its drawer there, and the URL changes so Back returns). Do not open an editable drawer for it in the other context, because it is unclear whether the change applies to the item or to the context. Actions that belong to the context, such as "Remove" from the group, stay in the context.
