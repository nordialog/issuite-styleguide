# Comments and rich text

Principle: writing a comment is one quiet field until the user starts; the thread shows who wrote what and when.

## Rules

### Writing

| ID | Rule | Status |
|---|---|---|
| CMT-01 | The comment field sits above the thread. Before focus it is one line with the placeholder "Write a comment…". On focus it grows, shows the formatting toolbar and the buttons. As in production. | Proposed |
| CMT-02 | Formatting uses the shared rich text editor (Quill). The toolbar has text formats, lists, link, quote, code and attach file, nothing else: no colours, fonts or font sizes. The toolbar is hidden until the user writes. | Proposed |
| CMT-03 | Buttons under the field, right-aligned (BTN-10): `Cancel` (text button) and `Save` (contained), both `size="small"`. `Save` is disabled while the field is empty or, when editing, unchanged. `Cancel` empties the field and collapses it. | Proposed |
| CMT-04 | If saving fails, the text stays in the field and an `<Alert severity="error">` under it says what failed (STA-21). Do not clear the field on error. A saved edit gives a success toast through `notify` (SNB-09). | Proposed |
| CMT-05 | Use the rich text editor for text people write to people: comments, case descriptions, emails. The code editor (CodeMirror) is only for code and expressions such as JSON or formulas, never for user text. | Proposed |

### The thread

| ID | Rule | Status |
|---|---|---|
| CMT-10 | Newest comment first, right under the comment field. | Proposed |
| CMT-11 | Each comment: `Avatar` 28px with the author's initial, the author's name in `subtitle2`, the time in `caption` `text.secondary` as `DD.MM.YYYY HH:mm` in a `<time>` element, then the text in `body2`. As in production. | Proposed |
| CMT-12 | A changed comment shows "Edited DD.MM.YYYY HH:mm" after the time, in the same style. | Proposed |
| CMT-13 | Only the author can edit. `Edit` is a small text button with `EditOutlined` after the time, and the comment is edited in place with the same field and buttons as CMT-03. | Proposed |
| CMT-14 | No comments: "No comments yet." in `text.secondary` (STA-01, STA-05). Loading: `LinearProgress` at the top of the thread (STA-12), not a spinner. | Proposed |

```jsx
// Right: one comment in the thread
<Stack component="article" direction="row" spacing={1.5} sx={{ alignItems: 'flex-start' }}>
  <Avatar sx={{ width: 28, height: 28, typography: 'body2' }}>K</Avatar>
  <Box sx={{ flex: 1, minWidth: 0 }}>
    <Stack direction="row" useFlexGap sx={{ alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
      <Typography variant="subtitle2">Kari Nordmann</Typography>
      <Typography component="time" dateTime="2026-12-14T09:12" variant="caption" color="text.secondary">14.12.2026 09:12</Typography>
      <Button size="small" startIcon={<EditOutlined />}>Edit</Button>
    </Stack>
    <Typography variant="body2">The meter was replaced on site.</Typography>
  </Box>
</Stack>

// Wrong: relative time, bold name in body text, delete as a red icon, spinner while loading
<Box>
  <b>Kari Nordmann</b> · 2 hours ago <IconButton color="error"><Delete /></IconButton>
  <CircularProgress />
</Box>
```

## Check before PR

- [ ] Comment field above the thread, one line until focus
- [ ] Toolbar without colours, fonts or sizes; hidden until the user writes
- [ ] `Cancel` and `Save`, small, right-aligned; `Save` disabled while empty or unchanged
- [ ] Text kept and an error alert shown when saving fails
- [ ] Newest first; name, `DD.MM.YYYY HH:mm` and "Edited" as in CMT-11 and CMT-12
- [ ] Only the author sees `Edit`
- [ ] Empty text and `LinearProgress`, no spinner
