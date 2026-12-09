# Side panel with icon bar

Principle: supporting panels (search parameters, details, status) sit behind a vertical icon bar at the left, so the user opens one when needed and gives the rest of the width to the work area.

Also called an activity bar. It is built from standard MUI parts: vertical `Tabs` with icon-only `Tab`s, and the panel in a horizontal `Collapse`. MUI's closest ready-made example is the "mini variant drawer"; use the pattern below instead, inside the page, not as an app-level `Drawer`.

| ID | Rule | Status |
|---|---|---|
| SPN-01 | Use it when a full-height work area (table, chart) needs a few supporting panels that the user switches between: search parameters, details of the selected object, status. Not for navigation between pages (use the top menu) or for one panel only (use a card). | Adopted |
| SPN-02 | Icon bar: `<Tabs orientation="vertical">` at the left inside the panel card, one `<Tab icon={...} aria-label="...">` per panel, no text. Every icon has a `Tooltip` with the panel name, `placement="right"`. Width 56px, each tab 48px high. The selected tab uses the standard tab colour and indicator. | Adopted |
| SPN-03 | Clicking an icon opens its panel. Clicking the active icon closes the panel; then only the icon bar is left and the work area takes the width. One panel at a time. | Adopted |
| SPN-04 | The panel opens with `<Collapse orientation="horizontal">`, width `20rem`. It has the same height as the work area next to it (DG-03) and scrolls on its own. | Adopted |
| SPN-05 | A panel behind the icon bar that shows information has a header: title `variant="h4"` (TYP-06, with status icons after it when relevant), a `Divider`, then the content with `p: 2`. The divider is always there, whatever the content. A search panel has no header; its fields start at the top. Applies only to panels behind the icon bar; a card on the page follows CRD-13. | Adopted |
| SPN-06 | The first panel (usually the search parameters) is open when the page loads. | Adopted |
| SPN-07 | At most five icons. Use well-known icons (`Search`, `OutlinedFlag`) or one capital letter for a domain object ("M" for metering point) when no icon fits. | Proposed |

```jsx
function SidePanel({ items, value, onChange }) {
  const active = items.find((i) => i.value === value);
  return (
    <Box component="aside" sx={{ ...cardSx, display: 'flex', flex: 'none', overflow: 'hidden' }}>
      <Tabs orientation="vertical" value={active ? value : false} onChange={(e, v) => onChange(v)}
        sx={{ borderRight: 1, borderColor: 'divider', minWidth: 56, '& .MuiTab-root': { minWidth: 56, minHeight: 48 } }}>
        {items.map((i) => (
          <Tab key={i.value} value={i.value} aria-label={i.label}
            onClick={() => i.value === value && onChange(null)} // SPN-03: active icon closes
            icon={<Tooltip title={i.label} placement="right"><span>{i.icon}</span></Tooltip>} />
        ))}
      </Tabs>
      <Collapse orientation="horizontal" in={!!active} unmountOnExit>
        <Box role="tabpanel" sx={{ width: '20rem', height: '100%' }}>{active?.content}</Box>
      </Collapse>
    </Box>
  );
}
```

Wrong: a row of `IconButton`s with your own selected background, a panel that is always open, or a separate `Drawer` that covers the work area.

## Check before PR

- [ ] Vertical `Tabs` with icon-only tabs, each with a right-hand `Tooltip` and `aria-label`
- [ ] Clicking the active icon closes the panel; the work area then takes the width
- [ ] Panel in a horizontal `Collapse`, `20rem` wide, as high as the work area, scrolls on its own
- [ ] An information panel has `h4` title, `Divider`, content `p: 2` (SPN-05)
- [ ] The first panel is open on load
- [ ] Panel card and work area are `gap: 2` apart, like other cards (SPC-04)
