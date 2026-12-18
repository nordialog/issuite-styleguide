# Menus (⋮ and action menus)

Principle: the menu collects rare and secondary actions. What the user does often stays visible outside the menu.

## When

| ID | Rule | Status |
|---|---|---|
| MNU-01 | Use a menu for 2 or more secondary actions on the same object (row, card, page). One action: show it as a button. | Proposed |
| MNU-02 | Save, search and the page's main action are never put in a menu. | Adopted |
| MNU-03 | The menu opens from a ⋮ button: `<IconButton aria-label="More actions"><MoreVert /></IconButton>` with a `Tooltip`. Never `MoreHoriz` (BTN-12). | Adopted |
| MNU-04 | At most two levels: a menu never opens a submenu inside a submenu (BRC-08). In action menus: no submenus at all. | Proposed |

## Content and order

| ID | Rule | Status |
|---|---|---|
| MNU-10 | Menu items are verbs in sentence case, without "…" unless the item opens a dialog or drawer that asks for more ("Rename…"). | Proposed |
| MNU-11 | Order: most common first, then rarer. Destructive items (Delete, Remove) are always last, separated from the rest by a `<Divider />`. | Proposed |
| MNU-12 | Destructive items use the normal text colour, not red. The consequence is explained in the confirmation dialog or with Undo. | Proposed |
| MNU-13 | No icons in menu items (ICN-03). | Proposed |
| MNU-14 | Items that are unavailable right now are shown disabled (`disabled`) when the user can understand why; hidden when the user can never use them (no access). | Proposed |
| MNU-15 | At most 7 items. More: split, or move something to its own page. | Proposed |
| MNU-16 | The menu is anchored to the button (`anchorEl`), opens downwards and right-aligned to the button (`anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}`, `transformOrigin={{ vertical: 'top', horizontal: 'right' }}`). | Proposed |
| MNU-17 | Keyboard: arrow keys move, Enter selects, Esc closes and focus returns to the ⋮ button (MUI does this; do not override). | Adopted (A11Y-04) |

```jsx
// Right
<Tooltip title="More actions">
  <IconButton aria-label="More actions" onClick={(e) => setAnchor(e.currentTarget)}><MoreVert /></IconButton>
</Tooltip>
<Menu anchorEl={anchor} open={!!anchor} onClose={close}
  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} transformOrigin={{ vertical: 'top', horizontal: 'right' }}>
  <MenuItem onClick={rename}>Rename…</MenuItem>
  <MenuItem onClick={exportCsv}>Export CSV</MenuItem>
  <Divider />
  <MenuItem onClick={askDelete}>Delete…</MenuItem>
</Menu>

// Wrong
<IconButton onClick={open}><MoreHoriz /></IconButton>             // horizontal, no name
<Menu …>
  <MenuItem><DeleteIcon /> <span style={{ color: 'red' }}>Delete</span></MenuItem>  // icon, red, first
  <MenuItem>Save</MenuItem>                                         // main action in a menu
  <MenuItem>More ▸</MenuItem>                                       // submenu
</Menu>
```

## Check before PR

- [ ] ⋮ is `MoreVert` with an `aria-label` and a `Tooltip`
- [ ] No main action in the menu
- [ ] Destructive items last, after a `Divider`
- [ ] No icons, no submenus
- [ ] No own `elevation`, shadow or border on the menu: the theme gives it elevation 8 and a border (CLR-08)
