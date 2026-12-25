# Buttons and button labels

Principle: one clear main action per area, everything else quieter. The button label says what happens.

## Types

| ID | Type | MUI | Use for | Not for | Status |
|---|---|---|---|---|---|
| BTN-01 | Primary | `<Button variant="contained">` | The most important action in a page, dialog, drawer or toolbar. **At most one per area.** | Navigation, Cancel | Adopted |
| BTN-02 | Secondary | `<Button variant="outlined">` | An alternative action that also does something (Preview, Export, Add filter) next to a primary | Cancel, Close (see BTN-04) | Proposed |
| BTN-03 | Text button | `<Button>` (variant `text` is the default) | Low priority: "Show all 12", "Show details", Cancel | The main action | Adopted |
| BTN-04 | Cancel | `<Button>` (text button) labelled `Cancel` | Closing without saving in a dialog, drawer, form or wizard | – | Adopted |
| BTN-05 | Destructive | `color="error"` on the same variant as otherwise | Deleting something that cannot be undone. `variant="contained" color="error"` only in the confirmation dialog | Remove with Undo (see [remove-with-undo](../patterns/remove-with-undo.md)) | Adopted |
| BTN-06 | Icon button | `<IconButton aria-label="…">` inside `<Tooltip title="…">` | Close (×), edit, ⋮, toolbar icons | Actions without a well-known icon. Use a text button | Adopted |
| BTN-07 | Menu button | `<IconButton aria-label="More actions"><MoreVert /></IconButton>` + `<Menu>` | Rare or secondary actions (Rename, Delete, Export). See [menus.md](menus.md) | Save, search or the page's main action | Adopted |
| BTN-08 | Link | `<Link href>` / `component={RouterLink}` | Navigating to another page | Performing an action. Use a button | Adopted |

## Rules

| ID | Rule | Status |
|---|---|---|
| BTN-10 | **Right-aligned button row** (dialog, drawer, wizard): Cancel first, primary at the far right. | Adopted |
| BTN-11 | **Left-aligned button row** (below a form on a page): primary first, Cancel right after it. | Adopted |
| BTN-12 | ⋮ menus are always vertical: `MoreVert`. Never `MoreHoriz` (⋯). | Adopted |
| BTN-13 | Waiting for a response: use `loading` on the button that was pressed. Not a separate spinner next to it. | Adopted |
| BTN-14 | Do not disable the primary button to show that the form is incomplete. Keep it enabled, validate on press and move focus to the first error. | Proposed |
| BTN-15 | Size: default (`medium`) in dialogs, drawers and forms. `size="small"` in toolbars, table cells and dense panels. Never `large`. | Proposed |
| BTN-16 | An icon in the button text (`startIcon`) only to make an action stand out: an action that is easy to miss and matters on the page (for example Customize on a dashboard), and the action buttons in a DataGrid toolbar (DG-15: `Add`, +, or a link to a related page). A create action ("New …", "Add …") in a card header also gets `startIcon={<Add />}`, so it stands apart from the card's other actions; actions that do not create anything (Edit, links such as Ledger, Show more, View all) have no icon. Use it sparingly: most buttons have text only, and the same action always has the same icon. | Adopted |
| BTN-17 | Sentence case: "Add user", not "ADD USER" or "Add User". | Adopted |
| BTN-18 | **⋮ and other icon buttons follow the size of the buttons next to them.** Next to small buttons (page header actions such as Send, a DataGrid toolbar, BTN-15): `<IconButton size="small">` with the icon in `fontSize="small"`, so the row has one height. Default size only where the neighbours are default size or the button stands alone. | Adopted |

```jsx
// Right: right-aligned (dialog/drawer)
<DialogActions sx={{ px: 3, pb: 2 }}>
  <Button onClick={onClose}>Cancel</Button>
  <Button variant="contained" type="submit" loading={busy}>Save</Button>
</DialogActions>

// Right: left-aligned (below a form on a page)
<Stack direction="row" spacing={1}>
  <Button variant="contained" type="submit">Save</Button>
  <Button onClick={reset}>Cancel</Button>
</Stack>

// Wrong: Cancel outlined, wrong order, two primary buttons
<DialogActions>
  <Button variant="contained">Save</Button>
  <Button variant="contained">Save and close</Button>
  <Button variant="outlined">Cancel</Button>
</DialogActions>

// Right: an icon that makes an easy-to-miss page action stand out (BTN-16)
<Button size="small" startIcon={<TuneOutlined />} onClick={openCustomize}>Customize</Button>

// Wrong: icons on every button in a row, so none of them stands out
<Button startIcon={<CloseOutlined />}>Cancel</Button>
<Button variant="contained" startIcon={<SaveOutlined />}>Save</Button>

// Right: menu button
<Tooltip title="More actions">
  <IconButton aria-label="More actions" onClick={openMenu}><MoreVert /></IconButton>
</Tooltip>

// Wrong: horizontal, no name
<IconButton onClick={openMenu}><MoreHoriz /></IconButton>
```

> Differs from the WIP document, where Cancel is a secondary button. Here Cancel is a text button (MUI default, decided by the GUI/UX team). Outlined is kept for alternative actions that actually do something.

## Button labels

| ID | Label | When | Expected behaviour |
|---|---|---|---|
| TXT-01 | Save | Save changes and stay in the same view | Confirmation in a snackbar |
| TXT-02 | Save and close | Saving also closes the view | – |
| TXT-03 | Cancel | Leave without saving | Ask only if significant work would be lost |
| TXT-04 | Delete | The content is deleted for good | Confirmation dialog that names what is deleted |
| TXT-05 | Remove | Taken out of a list, group or link; the content still exists | No confirmation, Undo in a snackbar |
| TXT-06 | Archive | Kept, but out of the active overview | Undo in a snackbar |
| TXT-07 | Next / Back | Between steps in a wizard | Data is kept between steps |
| TXT-08 | Create / Submit / Register … | Last step. Use the verb that describes the result | – |
| TXT-09 | Reset filters | Back to a defined starting state. Always say *what* is reset | – |
| TXT-10 | Close | Close a view with no unsaved changes (read only) | – |

Rule TXT-11: The primary button uses a verb that describes the action ("Create group"), never "OK" or "Yes".

## Check before PR

- [ ] At most one `variant="contained"` per dialog, drawer or section
- [ ] Cancel is a text button, in the right order for the alignment
- [ ] Every `IconButton` has an `aria-label` and a `Tooltip`
- [ ] No `MoreHoriz`
- [ ] Icons in button text only where they make an action stand out (BTN-16), not on every button
- [ ] Button labels in sentence case with a verb
