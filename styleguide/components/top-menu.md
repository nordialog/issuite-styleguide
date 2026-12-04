# Top menu (icons on the right)

Principle: what the user must see without searching is always visible. The rest is in one ⋮ menu with text. Nothing slides out or moves.

| ID | Rule | Status |
|---|---|---|
| TOP-01 | Always visible icon buttons, from the left: Notifications, Documentation, (Language on bilingual pages), light/dark, profile. Each has a tooltip and an `aria-label` (BTN-06). | Adopted |
| TOP-02 | The ⋮ button (`MoreVert`, BTN-12) is at the far right, after the profile, and opens a normal `Menu` with text: Data exchange, Developer, then a `Divider` and Settings. No icons in the menu items (ICN-03). | Adopted |
| TOP-03 | Notifications shows the unread count with a `Badge` (`color="error"`). No badge when everything is read. Notifications are never hidden in a menu. | Adopted |
| TOP-04 | No grid icon (Apps) for "more actions": it means "switch app". No button that slides out more icons. | Adopted |
| TOP-05 | Help and Send us feedback are not shown in the top menu. Settings is not a separate icon button; it is the last item in ⋮ (TOP-02). | Adopted |
| TOP-06 | Settings (last item in ⋮) opens a right `Drawer` (DRW-01), not a dialog. Each change applies at once and is remembered for the user, so there is no button row: only the close button in the header (no Save, Done or Close buttons). Personal: Language and Number format as select fields (FRM-01). Workspace: Manage widgets, collapsed by default; opening it shows one `Checkbox` per dashboard card (FRM-13) and the note "At least one widget must remain visible." (the last checked box is disabled). Choosing cards lives only here, not in a menu on the dashboard. Other (replaces "Advanced settings"), collapsed by default: the "Other" row with `ExpandMore` opens it (same as Manage widgets): Mark as test (`Switch` at the right end of the row; shows a `Chip` "Test" (`color="warning"`) next to the logo) and Restart guided tour. Rows are `ListItemButton` with primary and secondary text and a `ChevronRight` (or the `Switch`). Section titles `h5`. | Proposed (on trial) |
| TOP-07 | Clicking Notifications opens a `Popover` below the bell: title "Notifications" (`h4`), then the newest messages, each with a short title, one line of detail and the time (`body2`, `text.secondary`). Unread titles are `h5` (500). Opening the list marks everything as read and removes the badge. With no messages: "No new notifications" in `text.secondary`. | Proposed |
| TOP-08 | The Language button (TOP-01, only on pages that exist in both languages) shows a small flag for the language you switch **to**, not the current one: the UK flag on a Norwegian page, the Norwegian flag on an English page. The flag sits in the same 24 px box as the icons, with a thin `divider` outline. Tooltip and `aria-label` name the target language in that language ("English", "Norsk"). No text codes like "NO/EN" in the top menu. | Adopted |

```jsx
// Right
<Tooltip title="Notifications"><IconButton aria-label="Notifications, 3 unread">
  <Badge badgeContent={3} color="error"><NotificationsOutlined /></Badge>
</IconButton></Tooltip>
<Tooltip title="Documentation"><IconButton aria-label="Documentation"><MenuBookOutlined /></IconButton></Tooltip>
{/* bilingual page only, current language Norwegian: */}
<Tooltip title="English"><IconButton aria-label="English" lang="en" onClick={toggleLanguage}><FlagUK /></IconButton></Tooltip>
{/* light/dark, profile */}
<IconButton aria-label="More" onClick={openMenu}><MoreVert /></IconButton>
<Menu …>
  <MenuItem>Data exchange</MenuItem>
  <MenuItem>Developer</MenuItem>
  <Divider />
  <MenuItem>Settings</MenuItem>
</Menu>
```

Decided by the GUI/UX team 2026-12-02. ⋮ is at the far right so it matches the ⋮ menus elsewhere in the solution (always last in the row). Settings added to the bottom of ⋮ 2026-12-03, since it is used in prod. Its dialog with both Close and Done (which did the same thing) was replaced by an instant-apply drawer (TOP-06). The Documentation icon stays a direct link. Language as a flag (TOP-08) decided 2026-12-04: the text code was hard to read as a button. Flags stand for countries, not languages; accepted here since the product has exactly two languages, each tied to one flag.
