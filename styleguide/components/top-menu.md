# Top menu (icons on the right)

Principle: what the user must see without searching is always visible. The rest is in one ⋮ menu with text. Nothing slides out or moves.

| ID | Rule | Status |
|---|---|---|
| TOP-01 | Always visible icon buttons, from the left: Notifications, Favorites (TOP-11), Documentation, (Language on bilingual pages), light/dark, profile. Each has a tooltip and an `aria-label` (BTN-06). | Adopted |
| TOP-02 | The ⋮ button (`MoreVert`, BTN-12) is at the far right, after the profile, and opens a normal `Menu` with text: Data exchange, Developer, Admin (opens the settings overview, PAT-6), then a `Divider` and Settings. No icons in the menu items (ICN-03). | Adopted |
| TOP-03 | Notifications shows the unread count with a `Badge` (`color="error"`). No badge when everything is read. Notifications are never hidden in a menu. | Adopted |
| TOP-04 | No grid icon (Apps) for "more actions": it means "switch app". No button that slides out more icons. | Adopted |
| TOP-05 | Help and Send us feedback are not shown in the top menu. Settings is not a separate icon button; it is the last item in ⋮ (TOP-02). | Adopted |
| TOP-06 | Settings (last item in ⋮) opens a right `Drawer` (DRW-01), not a dialog. Each change applies at once and is remembered for the user, so there is no button row: only the close button in the header (no Save, Done or Close buttons). Personal: Language and Number format as select fields (FRM-01), then "Use favorites" as a `Switch` row (on by default, TOP-11). Workspace: Manage widgets, collapsed by default; opening it shows one `Checkbox` per dashboard card (FRM-13) and the note "At least one widget must remain visible." (the last checked box is disabled). Choosing cards lives only here, not in a menu on the dashboard. Other (replaces "Advanced settings"), collapsed by default: the "Other" row with `ExpandMore` opens it (same as Manage widgets): Mark as test (`Switch` at the right end of the row; shows a `Chip` "Test" (`color="warning"`) next to the logo) and Restart guided tour. Rows are `ListItemButton` with primary and secondary text and a `ChevronRight` (or the `Switch`). Section titles `h5`. | Proposed (on trial) |
| TOP-07 | Clicking Notifications opens a `Popover` below the bell: title "Notifications" (`h4`), then the newest messages, each with a short title, one line of detail and the time (`body2`, `text.secondary`). Unread titles are `h5` (500). Opening the list marks everything as read and removes the badge. With no messages: "No new notifications" in `text.secondary`. | Proposed |
| TOP-08 | The profile button opens a `Menu` anchored below it (MNU-16): first the signed-in user as an `Avatar` (initials or photo, 32px) with the name in `h5`, not clickable, then a `Divider` and "Log out". No icon on the menu item (MNU-13). Log out ends the session and goes to the sign-in page. | Adopted |
| TOP-09 | The product logo at the left end of the top bar links to Home (the dashboard), the same target as the first breadcrumb (BRC-02). | Adopted |
| TOP-10 | A mockup page shows one line right-aligned just under the top bar, where the production app shows its build reference: "Mockup · updated DD.MM.YYYY · style guide 1.N" (`body2`, `text.secondary`). The date is the last change to the page's own files and the version is the style guide version at that time. Both are generated when the page is committed or built, never typed by hand. Leave out the version if the page is older than the guide. | Adopted |
| TOP-11 | Favorites work like browser bookmarks. The star is filled (`Star`) when the current page is a favorite, otherwise outlined (`StarBorder`). Clicking it opens a `Popover` below the star: title "Favorites" (`h4`), the favorites as links, a `Divider`, and one action for the current page: "Add to favorites" or "Remove from favorites". Only the list scrolls; the title and the action are always visible. No limit on the number of favorites. The global search lists favorites first when the field is empty. No stars on the links in the main menu and no separate Favorites tab. "Use favorites" off in Settings hides the star and the favorites in search, and keeps the saved ones. | Adopted |

```jsx
// Right
<Tooltip title="Notifications"><IconButton aria-label="Notifications, 3 unread">
  <Badge badgeContent={3} color="error"><NotificationsOutlined /></Badge>
</IconButton></Tooltip>
<Tooltip title="Favorites"><IconButton aria-label={isFavorite ? "Favorites, this page is a favorite" : "Favorites"}>
  {isFavorite ? <Star /> : <StarBorder />}
</IconButton></Tooltip>
<Tooltip title="Documentation"><IconButton aria-label="Documentation"><MenuBookOutlined /></IconButton></Tooltip>
{/* light/dark, profile */}
<IconButton aria-label="More" onClick={openMenu}><MoreVert /></IconButton>
<Menu …>
  <MenuItem>Data exchange</MenuItem>
  <MenuItem>Developer</MenuItem>
  <MenuItem>Admin</MenuItem>
  <Divider />
  <MenuItem>Settings</MenuItem>
</Menu>
```

Decided by the GUI/UX team 2026-12-02. ⋮ is at the far right so it matches the ⋮ menus elsewhere in the solution (always last in the row). Settings added to the bottom of ⋮ 2026-12-03, since it is used in prod. Its dialog with both Close and Done (which did the same thing) was replaced by an instant-apply drawer (TOP-06). The Documentation icon stays a direct link. Admin added below Developer 2026-12-04. Profile menu with Log out added 2026-12-07, as in prod but without the icon on the menu item. The mockup stamp under the top bar (TOP-10) added 2026-12-09, so a mockup is never mistaken for a test environment and shows how current it is. Favorites (TOP-11) added 2026-12-23: a quick way to the few pages a user needs daily, without more items in the main menu. It can be turned off because some customers only have a few pages.
