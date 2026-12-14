# File upload

Principle: the user knows before choosing which files are allowed, sees what was chosen, and is told per file what went wrong.

## Rules

| ID | Rule | Status |
|---|---|---|
| UPL-01 | Two forms only. An upload area (import, documents): a drop zone with a `Choose files` button. A single attachment in a form or comment: a text button `Attach file` with `AttachFileOutlined`. Not an icon button alone. | Proposed |
| UPL-02 | Drop zone look: 1px dashed border in `divider`, `borderRadius: 1`, padding `3`, centred `body2` text "Drag files here or" followed by the `Choose files` text button. While a file is dragged over it the border turns `primary.main`. No hex colours, no illustration (STA-04). | Proposed |
| UPL-03 | Under the drop zone or button, before anything is chosen, say which files are allowed in `caption` `text.secondary`: "CSV or XLSX, up to 10 MB". The same limits are set in code (`accept`, `maxSize`). | Proposed |
| UPL-04 | Each chosen file is a row: `InsertDriveFileOutlined`, the file name in `body2`, the size in KB or MB (`1.4 MB`, never bytes) in `text.secondary`, and a remove `IconButton` with `CloseOutlined` and `aria-label="Remove {file name}"` in the default colour, not red. | Proposed |
| UPL-05 | A rejected file stays in the list with the reason under its name in `error.main` `caption`, naming the limit: "report.pdf is 14 MB. The limit is 10 MB." No separate red box for rejections. | Proposed |
| UPL-06 | While a file uploads, its row shows `LinearProgress` (STA-12). If the upload fails, the row says so and offers `Try again` (STA-20). | Proposed |
| UPL-07 | The button is a real button that opens the file dialog, so the upload works with the keyboard and screen readers; dragging is only a shortcut. | Proposed |

```jsx
// Right: drop zone with button and limits, file row with size and neutral remove
<Box {...getRootProps()} sx={{ border: 1, borderStyle: 'dashed', borderColor: isDragActive ? 'primary.main' : 'divider', borderRadius: 1, p: 3, textAlign: 'center' }}>
  <input {...getInputProps()} />
  <Typography variant="body2" component="span">Drag files here or </Typography>
  <Button onClick={open}>Choose files</Button>
</Box>
<Typography variant="caption" color="text.secondary">CSV or XLSX, up to 10 MB</Typography>
<Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
  <InsertDriveFileOutlined fontSize="small" />
  <Typography variant="body2">readings-q3.csv</Typography>
  <Typography variant="body2" color="text.secondary">1.4 MB</Typography>
  <IconButton size="small" aria-label="Remove readings-q3.csv"><CloseOutlined fontSize="small" /></IconButton>
</Stack>

// Wrong: hex border, size in bytes, red delete icon, limits only in the error
<Box sx={{ border: '1px solid #d9d9d9' }}>Drop here</Box>
<Typography>readings-q3.csv · 1468006 bytes</Typography>
<IconButton color="error"><Delete /></IconButton>
```

## Check before PR

- [ ] Drop zone with `Choose files`, or `Attach file` text button for a single attachment
- [ ] Dashed `divider` border, primary while dragging, no hex
- [ ] Allowed types and size shown before choosing, and set in code
- [ ] File rows with size in KB/MB and a neutral remove button with a label
- [ ] Rejected files show the reason and the limit
- [ ] `LinearProgress` while uploading, `Try again` on failure
