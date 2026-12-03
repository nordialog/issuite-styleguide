# Top menu (icons on the right)

Principle: what the user must see without searching is always visible. The rest is in one ⋮ menu with text. Nothing slides out or moves.

| ID | Rule | Status |
|---|---|---|
| TOP-01 | Always visible icon buttons, from the left: Notifications, Documentation, (Language on bilingual pages), light/dark, profile. Each has a tooltip and an `aria-label` (BTN-06). | Adopted |
| TOP-02 | The ⋮ button (`MoreVert`, BTN-12) is at the far right, after the profile, and opens a normal `Menu` with text: Data exchange, Developer, then a `Divider` and Settings. Only Settings has an icon (`ListItemIcon` with `SettingsOutlined`) so it stands apart; the other items have none (ICN-03). | Adopted |
| TOP-03 | Notifications shows the unread count with a `Badge` (`color="error"`). No badge when everything is read. Notifications are never hidden in a menu. | Adopted |
| TOP-04 | No grid icon (Apps) for "more actions": it means "switch app". No button that slides out more icons. | Adopted |
| TOP-05 | Help and Send us feedback are not shown in the top menu. Settings is not a separate icon button; it is the last item in ⋮ (TOP-02). | Adopted |

```jsx
// Right
<Tooltip title="Notifications"><IconButton aria-label="Notifications, 3 unread">
  <Badge badgeContent={3} color="error"><NotificationsOutlined /></Badge>
</IconButton></Tooltip>
<Tooltip title="Documentation"><IconButton aria-label="Documentation"><MenuBookOutlined /></IconButton></Tooltip>
{/* light/dark, profile */}
<IconButton aria-label="More" onClick={openMenu}><MoreVert /></IconButton>
<Menu …>
  <MenuItem>Data exchange</MenuItem>
  <MenuItem>Developer</MenuItem>
  <Divider />
  <MenuItem><ListItemIcon><SettingsOutlined fontSize="small" /></ListItemIcon>Settings</MenuItem>
</Menu>
```

Decided by the GUI/UX team 2026-12-02. ⋮ is at the far right so it matches the ⋮ menus elsewhere in the solution (always last in the row). Settings added to the bottom of ⋮ 2026-12-03, since it is used in prod.
