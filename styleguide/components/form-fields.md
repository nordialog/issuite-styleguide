# Form fields

Principle: MUI outlined fields with the label in the outline. An error is stated once, below the field, when the user tries to move on.

| ID | Rule | Status |
|---|---|---|
| FRM-01 | `<TextField>` with `variant="outlined"` (default) and `label`. The label sits in the outline (notch), never as separate text above the field. | Adopted |
| FRM-02 | Size: `size="small"` in toolbars, filters and dense panels; default in dialogs, drawers and form pages. The same size for every field in one form. | Proposed |
| FRM-03 | Fields stand in one column with `gap: 2`. Two fields side by side only when they belong together (From/To, Postcode/City). | Proposed |
| FRM-04 | Width follows the expected content: date about `11rem` (DTP-04), postcode 120px, otherwise full width in a drawer/dialog. Do not stretch short fields across the whole page. | Proposed |
| FRM-05 | Required fields: `required` (MUI shows `*`). Optional fields are not marked. | Proposed |
| FRM-06 | Validate on submit and on `blur` of the field that changed. Not while the user is typing for the first time. | Adopted |
| FRM-07 | Errors: `error` + `helperText` saying what to do ("Enter an email address."), not what is wrong ("Invalid input"). Focus moves to the first field with an error. | Adopted |
| FRM-08 | Reserve room for helper text (`helperText={error \|\| ' '}`) where errors can appear, so the form does not jump. | Adopted |
| FRM-09 | A placeholder never replaces a label. Use placeholders only for format ("dd.mm.yyyy") or in search fields. | Adopted |
| FRM-10 | Choosing options: see [selection-controls.md](selection-controls.md) (SEL-01 to SEL-07). | – |
| FRM-11 | Read-only values are shown as text (label in `text.secondary` + value), not as a disabled field. In an edit form they stand as text at the top, and only the fields that can be changed are form fields. | Adopted |
| FRM-12 | A `<form>` with `onSubmit`, so Enter submits. The primary button is `type="submit"`. | Adopted |
| FRM-13 | Radio buttons and checkboxes in drawers, dialogs and forms: `size="small"`, text `body2` (`slotProps={{ typography: { variant: 'body2' } }}`), and the group label (`FormLabel`) in `body2`/`text.secondary` like the labels in display fields. That puts them on the same scale as the fields around them. | Adopted |
| FRM-14 | Error state is always the MUI outlined field with `error` **and** a `helperText` message below it: red outline, red label and red helper text, all from the theme (`error.main`). Never `error` without a message, never a message without `error`, never a filled or standard variant, and no own red text, icon or border. | Adopted |

```jsx
// Right
<Box component="form" noValidate onSubmit={submit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
  <TextField label="Name" value={name} onChange={…} autoFocus />
  <TextField label="Email" type="email" required value={email} onChange={…}
    error={!!error} helperText={error || ' '} />
</Box>

// Wrong
<Typography>Email</Typography>
<TextField placeholder="Email" sx={{ fontSize: 13 }} />
{error && <Typography color="red">Invalid input!</Typography>}
```

### Error state (FRM-14)

```jsx
// Right: red outline, label and helper text from the theme
<TextField label="Email" value={email} onChange={…}
  error helperText="Enter an email address." />

// Wrong: red outline with no message
<TextField label="Email" error />
// Wrong: filled or standard variant
<TextField variant="filled" label="Email" error helperText="Enter an email address." />
// Wrong: own red text or border
<TextField label="Email" sx={{ '& fieldset': { borderColor: 'red' } }} />
<Typography color="error">Enter an email address.</Typography>
```

## Display fields (read only)

Label and value are both `bodyMedium`; the label in secondary colour (TYP-09).

```jsx
// Label above value, empty value as an en dash
<Box>
  <Typography variant="bodyMedium" color="text.secondary" component="dt">Grid area</Typography>
  <Typography variant="bodyMedium" component="dd">{gridArea || <Dash />}</Typography>
</Box>
```

## Check before PR

- [ ] Every field has a `label`; no label as separate text above the field
- [ ] Error messages say what the user should do
- [ ] Every field with `error` has a `helperText` message, outlined variant only (FRM-14)
- [ ] Enter submits the form
- [ ] The same field size throughout the form
