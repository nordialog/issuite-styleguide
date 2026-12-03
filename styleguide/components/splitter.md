# Splitter (resizable panels)

Principle: when a list and its details sit side by side, the user decides how much room each gets. The handle is quiet until it is used.

## Rules

| ID | Rule | Status |
|---|---|---|
| SPL-01 | Use a splitter between two panels side by side that both need room, e.g. a table and the details of the selected row. Not for fixed layouts or between cards on a dashboard. | Adopted |
| SPL-02 | Look: a 16px wide zone between the panels with a 1px line in `divider` colour from top to bottom, and the `DragIndicator` icon (16px, `text.disabled`) in the middle. Hover and keyboard focus turn the icon `primary.main`. Cursor `col-resize`. No other styling. As in production. | Adopted |
| SPL-03 | Accessible: `role="separator"`, `aria-orientation="vertical"`, `aria-label` naming both panels ("Resize table and details panels"), `aria-controls` with both panel ids, `aria-valuenow`/`aria-valuemin`/`aria-valuemax` as the first panel's width in percent, and `tabIndex={0}`. A tooltip shows the label. | Adopted |
| SPL-04 | Keyboard: ← and → change the width, Home and End go to the limits. Double-click resets to the default split. | Adopted |
| SPL-05 | Each panel keeps a minimum width (in production 25–75 %). Remember the user's split for the page. | Proposed |
| SPL-06 | On narrow screens the panels stack or one is shown at a time, and the splitter is hidden. | Adopted |

```jsx
// Right: as in production
<Tooltip title="Resize table and details panels">
  <Box
    role="separator" aria-orientation="vertical" aria-label="Resize table and details panels"
    aria-controls={`${tableId} ${detailsId}`} aria-valuemin={25} aria-valuemax={75} aria-valuenow={Math.round(value)}
    tabIndex={0}
    onPointerDown={startDrag} onPointerMove={drag} onPointerUp={endDrag} onDoubleClick={() => resize(50)} onKeyDown={onKey}
    sx={{
      display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'col-resize', touchAction: 'none',
      color: 'text.disabled', position: 'relative',
      '&::before': { content: '""', position: 'absolute', top: 0, bottom: 0, width: '1px', bgcolor: 'divider' },
      '&:hover, &:focus-visible': { color: 'primary.main', outlineColor: 'primary.main' },
    }}
  >
    <DragIndicator sx={{ fontSize: 16, bgcolor: 'background.paper', zIndex: 1 }} />
  </Box>
</Tooltip>

// Wrong: a coloured bar, no keyboard, no label
<Box onMouseDown={startDrag} sx={{ width: 6, bgcolor: '#ccc', cursor: 'col-resize' }} />
```

## Check before PR

- [ ] 16px zone, 1px divider line, `DragIndicator` that turns primary on hover and focus
- [ ] `role="separator"` with label, `aria-controls`, values in percent and `tabIndex={0}`
- [ ] Arrow keys, Home/End and double-click work
- [ ] Hidden on narrow screens
