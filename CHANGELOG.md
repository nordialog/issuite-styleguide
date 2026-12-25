# Changelog

Versions of [`styleguide-all.md`](styleguide-all.md). The version goes up by one each time the guide or the theme changes; the number and date are at the top of the file. If you uploaded the file to an AI tool, compare its version with the newest one here and upload it again when it has changed.

Newest file: https://raw.githubusercontent.com/nordialog/issuite-styleguide/main/styleguide-all.md

## 1.87 · 2026-12-25

- Buttons: BTN-16 extended (GUI/UX team decision). A create action ("New …") in a card header gets a plus (`startIcon={<Add />}`), the same icon as in the DataGrid toolbar, so it stands apart from the card's other actions. Actions that do not create anything (Edit, Ledger, Show more, View all) stay without an icon.

## 1.86 · 2026-12-24

- Data grid: new DG-33 (Adopted, GUI/UX team decision). With two segmented quick filters in a toolbar, the one that decides whose data comes first (Mine / All), then status. Counts in the second follow the first.

## 1.85 · 2026-12-23

- Data grid: DG-02 is stricter (Adopted, GUI/UX team decision). Readability first: columns sit together at the left with fixed widths, and spare space on a wide screen stays empty to the right of the last column. Only one column with really long text may grow, and only up to a `maxWidth`.

## 1.84 · 2026-12-23

- Top menu: new TOP-11 (Adopted, GUI/UX team decision). Favorites: a star next to Notifications, filled when the current page is a favorite, opens the list where the page is added or removed. TOP-01 includes the star, and TOP-06 the "Use favorites" switch in Settings.

## 1.83 · 2026-12-22

- Breadcrumbs: new BRC-10 (Adopted, GUI/UX team decision). Every page not approved for production is marked after its name in the breadcrumbs: `(alpha)` for internal access only, `(beta)` for customer access for testing. The mark is removed only when the page is approved.

## 1.82 · 2026-12-22

- Selection controls: new SEL-12 (Adopted, GUI/UX team decision). A segmented button group keeps its natural width at the left and is never stretched to full width.

## 1.81 · 2026-12-21

- New file `components/chip.md` with CHP-01–CHP-07 (Proposed): when to use a chip (status, removable value, count), small outlined status chips, one colour per meaning (success, primary, warning, error, default), chips only for deviating statuses, same status chip in header, search hits and recent lists, no own height.

## 1.80 · 2026-12-21

- Data grid: new DG-32 (Adopted, GUI/UX team decision). Rows that expand show a chevron (`ChevronRight` / `ExpandMore`) for both tree data and the detail panel, never MUI's plus and minus.

## 1.79 · 2026-12-21

- Data grid: new DG-31 (Adopted, GUI/UX team decision). Title or result text at the left of the toolbar lines up with the first column's text (`pl: 0.5`).

## 1.78 · 2026-12-21

- Data grid: new DG-27 (sort only where meaningful, default sort per table, sorting covers all data when paginated), DG-28 (column menu limited to what the table supports), DG-29 (no results overlay with Clear search / Reset filters), DG-30 (selected rows and count visible). All Adopted, from the GUI/UX team's data grid guidelines.

## 1.77 · 2026-12-21

- Data grid: new DG-26 (Adopted, GUI/UX team decision). The column that opens or identifies the row has `hideable: false`, so the user cannot hide it.

## 1.76 · 2026-12-21

- Data grid: DG-17 extended (Adopted, GUI/UX team decision). Tables with a saved layout let the user move columns by drag and drop, so they choose the order they save. Needs DataGridPro/Premium.

## 1.75 · 2026-12-18

- Buttons: new BTN-18 (Adopted, GUI/UX team decision). ⋮ and other icon buttons follow the size of the buttons next to them: next to small buttons (page header actions, DataGrid toolbar) `size="small"` with `fontSize="small"` icon, so the row has one height.

## 1.74 · 2026-12-18

- Card: CRD-13 changed and now Adopted (GUI/UX team decision). Every card with a title has a divider between header and content, also when the content is fields or text, so all cards on a page look the same. SPN-05 and the settings overview (PAT-6) now point to the same rule.
- DataGrid: new DG-25 (Adopted, GUI/UX team decision). Export is always the Export icon button in the toolbar (between Filters and Search, DG-15), which opens a small menu "Download as CSV" / "Download as Excel" (`ExportCsv`, `ExportExcel`). Never in ⋮, never as a text button. Other output such as account statements or reports stays in ⋮.

## 1.73 · 2026-12-18

- Colour: new CLR-08 (Adopted, GUI/UX team decision). Floating surfaces (Menu, Select and Autocomplete lists, date picker, Popover) get MUI elevation 8 (the MUI default, no border), set in the theme (`MuiPopover`, `MuiAutocomplete`, `MuiPickersPopper`). The weak production shadow (`0 1px 4px` 8 %) made white menus disappear on a white page. Token `shape.popoverShadow` replaced by `shape.floating`. Menus checklist names it.

## 1.72 · 2026-12-17

- New component file keyboard-shortcuts.md (Adopted, GUI/UX team decision): Shift+F toggles fullscreen and Shift+M toggles the map wherever they exist (KEY-01, KEY-02), never while typing in a field or with Ctrl/Cmd/Alt (KEY-03), the shortcut in the control's tooltip (KEY-04), a one-time map tip (KEY-05), an exit hint "Press Shift+F to exit fullscreen" (KEY-06; Esc still works but is not mentioned), and only on the page that shows the function (KEY-07).

## 1.71 · 2026-12-16

- DataGrid: new DG-24 (Adopted, GUI/UX team decision). Several filters at once is the standard in every table: the built-in filter panel with "Add filter", "Remove all" and And/Or, never turned off per table. The data-grid file now names `DataGridPremium` (`@mui/x-data-grid-premium`), the licence used in production, instead of the MIT grid.

## 1.70 · 2026-12-16

- DataGrid: new DG-23 (Adopted, GUI/UX team decision). With one or more filters set, the Filters toolbar icon shows a blue dot (`Badge color="primary" variant="dot"` from `FilterPanelTrigger` state); no dot without filters. Toolbar example and list/search page legends updated.

## 1.69 · 2026-12-16

- List page (PAT-1) and search page (PAT-7) sketches: removed the extra toolbar icons that read as Density and sort, and added a legend for the icons. Matches DG-01 (no density button, all tables compact) and DG-15.

## 1.68 · 2026-12-15

- Card and DataGrid: exception to CRD-26 / DG-21 (GUI/UX team decision). In a table edited in place where users refresh as part of editing, Refresh may be the first edit action in the toolbar (DG-22), icon only with the time in its tooltip; the footer then has no refresh or time.

## 1.67 · 2026-12-15

- DataGrid: new DG-22 (Adopted, GUI/UX team decision). In a table edited in place, actions that change data (Edit, Save, Undo, bulk fixes) sit at the left of the toolbar, above the first columns; view tools (Refresh, Columns, Filters, Export, Search, ⋮) stay at the right. Actions shown only in edit mode keep their place when hidden. DG-15 points to it. Right/wrong example and checklist item in data-grid.md.

## 1.66 · 2026-12-15

- Card and DataGrid: new CRD-26 and DG-21 (Adopted, GUI/UX team decision). Last updated and refresh in a card or table footer: Refresh icon button with tooltip at the left, then "Updated DD.MM.YYYY HH:mm" in `body2`/`text.secondary`, no seconds, never a blue text button. Right/wrong example and checklist item in card.md.

## 1.65 · 2026-12-15

- Buttons and icons: an icon in button text is allowed when it makes an action stand out, such as an easy-to-miss page action, used sparingly and always the same icon for the same action (GUI/UX team decision). BTN-16 rewritten and now Adopted, with a right/wrong example; ICN-03 no longer bans icons in button text, only decorative icons next to headings and menu items.

## 1.64 · 2026-12-14

- Foundations: new section "Where styling lives" (GUI/UX team decision). STY-01: the look of a component is set in the theme and its overrides, never on the page. STY-02: `sx` only for layout and placement with theme values. STY-03: no hex, font sizes, px spacing, shadows, numeric radius or own colours on MUI components in `sx`, `style`, `styled()` or CSS. STY-04: no `'& .Mui…'` selectors, `!important` or restyling `styled()` wrappers. STY-05: a new look becomes a theme variant or override. All Adopted. STY-06 (Proposed): shared styles such as `cardSx` are imported, not copied.

## 1.63 · 2026-12-14

- New component file `accordion.md` (ACC-01–08, Proposed): when to use an accordion, theme defaults (border, grey summary, chevron at the left), summary text `subtitle2`, closed by default, nothing interactive in the summary, no nesting.
- New component file `comments.md` (CMT-01–05, CMT-10–14, Proposed, based on production): comment field above the thread that grows on focus, rich text toolbar without colours or sizes, Cancel/Save, text kept on error; thread newest first with avatar, name, `DD.MM.YYYY HH:mm` and "Edited", only the author edits. The code editor is for code only.
- New component file `file-upload.md` (UPL-01–07, Proposed): drop zone with Choose files or an Attach file text button, dashed divider border, limits shown before choosing, file rows with size in KB/MB and a neutral remove button, reason per rejected file, `LinearProgress` while uploading.

## 1.62 · 2026-12-11

- Selection controls: the control follows one or several and the number of options (GUI/UX team decision). One: 2–5 radio or select, depending on room and layout (SEL-02), 6–15 select (SEL-04, now Adopted), over 15 autocomplete (SEL-05, now Adopted). Several: up to about 8 checkboxes (SEL-03), 9–30 checkboxes with the most used first and "Show more" (new SEL-10), over 30 autocomplete with chips (SEL-05).
- New SEL-11 (Adopted): no multi-select in a drop-down (`TextField select multiple`). SEL-08 now applies to `Autocomplete multiple` only; examples updated.

## 1.61 · 2026-12-11

- Selection controls: new SEL-09 (Adopted, GUI/UX team decision). A framed group of checkboxes or radio buttons is a `fieldset` with the group name as `legend` in the frame, like an outlined field, not a heading above the frame. Includes when to use it and when not, with a right/wrong example.

## 1.60 · 2026-12-09

- Top menu: new TOP-10 (Adopted, GUI/UX team decision). A mockup page shows "Mockup · updated DD.MM.YYYY · style guide 1.N" right-aligned just under the top bar, generated from the page's last change, never typed by hand.

## 1.59 · 2026-12-09

- Card and side panel: SPN-05 and CRD-13 no longer conflict. SPN-05 (Adopted) applies to panels behind the side panel icon bar, which always have a divider under the header. CRD-13 (Proposed) applies to cards on the page: divider only when a table or list runs edge to edge. New CRD-18 (Proposed): the card header keeps the same height with or without an action or status chip.

## 1.58 · 2026-12-09

- Snackbar: the custom production look (white with coloured left border) is dropped by decision of the GUI/UX team. The toast is the standard MUI `Alert` `variant="filled"` inside a top-right `Snackbar`, with theme colours and default icons (SNB-05, SNB-06; SNB-01 stays top right). `toastSx` removed from the theme; token `feedback.toast` updated. ALR-10 notes that `filled` is only for the toast; ALR-17 has no exception any more. `notify` stays the API in the app (SNB-09, SNB-10).

## 1.57 · 2026-12-09

- Snackbar: the app's toast is notistack via `packages/core/utils/notify`. SNB-09 now also rules out calling `enqueueSnackbar` directly. New SNB-10 (Adopted, production): `notifyLocale(localeKey, variant, values)`, `notifyMessage` only without a locale key. Right/wrong examples for the app; the `Snackbar` + `Alert` example is for mockups.

## 1.56 · 2026-12-09

- Snackbar: new SNB-09 (Adopted, production). In the app a toast is shown with `notify` from `packages/core/utils/notify`, not the deprecated `useMutateSnackbar` and `@extended/Snackbar`. The `Snackbar` + `Alert` + `toastSx` build is for mockups.

## 1.55 · 2026-12-09

- Snackbar is the toast used in production: top right (SNB-01 changed from bottom left), an `Alert` inside the `Snackbar` with the new `toastSx` (white, shadow, 4px left border and filled icon in the severity colour, close ×; SNB-05, token `feedback.toast`). Green on success, red when the action failed (SNB-06). All three Adopted (production).
- New Proposed rules: an error toast stays until closed (SNB-07); Undo sits in `action` before the × (SNB-08). ALR-11 and ALR-17 point to the toast exception; the remove-with-undo pattern uses the toast.

## 1.54 · 2026-12-09

- States: STA-01 sharpened. An empty table never shows the default "No rows"; the text says why it is empty and names the chosen period or filter ("No late-payment interest for Q3 2026."). Still Proposed.
- States: new STA-06 (Proposed). A summary or control panel that waits for a user action shows one line naming the step instead of fields with `–`, and hides its status, alerts and actions until they have a value.

## 1.53 · 2026-12-09

- Spacing between cards is `gap: 2` (16px), not `gap: 3` (24px), as on the IS Suite dashboard (SPC-04, CRD-15, token `spacing.cardGap`). SPC-04 now names panels and side-by-side cards too, so it covers a search card above a table and a side panel next to it. Detail page, search page and settings overview patterns, and the side panel checklist, follow.

## 1.52 · 2026-12-08

- New generated files for agents with file access: `styleguide-core.md` (core principles, foundations and typography rules, which file covers what) and `styleguide-rules.md` (every rule without examples). Agents read the core file and one component file instead of README, foundations, typography or the whole guide. `AGENTS.md` and the snippet in `styleguide/README.md` say so. No rules changed.

## 1.51 · 2026-12-08

- Theme: `h4` is 16/24px, weight 500 (tokens `typography.h4`), so `variant="h4"` gives the card title size. The rest of the heading scale is not in the theme yet.

## 1.50 · 2026-12-08

- Side panel: SPN-05 panel title is `h4` (TYP-06), not `subtitle2`.

## 1.49 · 2026-12-08

- Side panel with icon bar (new file, SPN-01–07): vertical icon-only Tabs with tooltips at the left; clicking opens a 20rem panel in a horizontal Collapse, clicking the active icon closes it. SPN-01–06 decided by the GUI/UX team.

## 1.48 · 2026-12-08

- Charts (new file, CHT-01–03): all MUI X Charts take series colours from the IS Suite chart palette in the theme (`MuiChartsDataProvider`), same in light and dark; one chart per series uses palette colour i. CHT-01/02 decided by the GUI/UX team. New token `chart.palette`.

## 1.47 · 2026-12-08

- Dialog (DLG-09): confirm actions with large consequences outside the page, such as sending values to billing that can change invoices, in a dialog that names the scope. Decided by the GUI/UX team.

## 1.46 · 2026-12-08

- Selection controls (SEL-08): every multi-select shows a checkbox in front of each option; a light row background alone is too hard to see. Decided by the GUI/UX team.

## 1.42 · 2026-12-07

- Breadcrumbs (BRC-09): the start page (dashboard) has no breadcrumbs.

## 1.41 · 2026-12-07

- DataGrid: no Density button in the toolbar; all tables are compact (DG-01, DG-15, list page pattern, example code). Decided by the GUI/UX team.

## 1.40 · 2026-12-07

- Form fields (FRM-14): error state is always outlined with `error` and a `helperText` message below the field (red outline, label and helper text from the theme). Never `error` without a message, no filled or standard variant, no own red text or border.

## 1.39 · 2026-12-07

- Cards (CRD-25): "Open in new tab" only on cards whose content has its own page, as a quiet icon button without border. With a segmented control in the same card, the control moves to the top of the content.

## 1.37 · 2026-12-04

- New component file `date-picker.md` (DTP-01–06): MUI X DatePicker/DateTimePicker, quiet outlined calendar icon (20px, `action.active`, never filled or black), `DD.MM.YYYY` / `DD.MM.YYYY HH:mm` without seconds, same size as other fields, Monday first. Theme sets icon and format; `tokens.json` has widths and formats. FRM-04 date width now `11rem`.

## 1.36 · 2026-12-04

- Tables (DG-20): a full-page table measures its height again whenever the layout above or below changes (top menu, breadcrumbs, fonts, tabs), not once on mount, and subtracts what lies below it. Shared `useFillHeight` hook as an example.

## 1.35 · 2026-12-04

- Quick view (PAT-8): "Open case" is a neutral text button with the icon first (as toolbar actions, DG-15), not a bare icon.

## 1.34 · 2026-12-04

- Quick view (PAT-8): where to use it (adopted). The list where the object lives opens the full page; everywhere else opens the quick view.

## 1.33 · 2026-12-04

- Quick view (PAT-8): header is a breadcrumb, path first and the ID last (Metering / Equipment & access / CM-10207), copy icon after the ID.

## 1.32 · 2026-12-04

- Quick view (PAT-8): the ID in the header is the link to the detail page, with a copy icon right after it (tooltip Copy case ID / Copied). The title is not a link.

## 1.31 · 2026-12-04

- New pattern: quick view in a large dialog (PAT-8, proposed). Open a case or task from a list or dashboard card, change status/priority/assignee/due in place, Open page icon for the full page. DLG-08 points to it.

## 1.30 · 2026-12-04

- Card (CRD-24, TAB-09): a card that switches between variants of its content uses the same segmented control as the DataGrid toolbar (DG-18), on the right of the header. One segmented style everywhere.

## 1.29 · 2026-12-04

- Card (CRD-17, CLR-07): in dark mode cards get a lighter surface than the page, `background.card` (#1e1e1e, elevation 1 as MainCard) and shadow `z1`. New token `background.card`; `cardSx` and the DataGrid header use it.

## 1.28 · 2026-12-04

- Search page (PAT-7): saving a search (Save search after Search, name in a drawer) and a My searches card with Rename… / Remove with Undo.

## 1.27 · 2026-12-04

- New pattern: search page (PAT-7, proposed). Search card with search in, one search field, criteria chips and a filter drawer; results below; saved searches tab. List page (PAT-1) points to it.

## 1.26 · 2026-12-04

- Top menu (TOP-02): Admin added to the ⋮ menu, below Developer.

## 1.25 · 2026-12-04

- Settings overview (PAT-6): search field above the cards; cards without matches are hidden.

## 1.24 · 2026-12-04

- Settings overview (PAT-6): divider between card title and the list of links (CRD-13).

## 1.23 · 2026-12-04

- New pattern: settings overview (PAT-6, Proposed). Admin page with one card per domain and links to its settings pages.

## 1.22 · 2026-12-04

- Top menu: TOP-08 (Language button as a flag) removed. Production switches language another way; the ID stays unused.

## 1.21 · 2026-12-04

- Top menu: the Language button shows the flag of the language you switch to (UK flag on a Norwegian page, Norwegian flag on an English page), with tooltip and `aria-label` "English"/"Norsk"; no "NO/EN" text (new TOP-08). Decided by the GUI/UX team.

## 1.20 · 2026-12-04

- Typography: the value in a display field is the same size as table cells (`body2`), never `body1` or larger (new TYP-12). Decided by the GUI/UX team.

## 1.18 · 2026-12-03

- DataGrid: each variant of a segmented quick filter loads once with skeleton rows and is kept for the visit; switching back is instant and keeps search, filter and sorting; Refresh reloads (new DG-19). Refresh is the first standard toolbar icon when the data can change (DG-15). As in production.

## 1.17 · 2026-12-03

- Buttons: the example icon for a toolbar link is no longer named; any fitting icon is allowed (BTN-16, DG-15).

## 1.16 · 2026-12-03

- DataGrid: the segmented quick filter is size small, with text the same size as the cells and the height of the toolbar icon buttons (DG-18, example code). As in production.

## 1.15 · 2026-12-03

- Tabs vs. quick filter: tabs are for different content (new TAB-09); variants of the same list (such as Ongoing / FASIT, My cases / All) are a segmented quick filter at the left of the DataGrid toolbar, with segment styling in the example code (new DG-18). As in production.

## 1.14 · 2026-12-03

- Buttons: a DataGrid toolbar action other than add may also have a fitting icon, such as an outlined error icon on a link to an errors page (BTN-16, DG-15).

## 1.13 · 2026-12-03

- DataGrid toolbar: action buttons (the add action and links such as an errors page) are neutral text buttons in the normal text colour with a grey hover, not blue (DG-15, list page pattern, example code). As in production.

## 1.12 · 2026-12-03

- New component file splitter.md: resizable panels with a 1px divider line and a DragIndicator grip, keyboard and screen reader support, as in production (SPL-01 to SPL-06).

## 1.6 · 2026-12-03

- DataGrid: important tables have Save layout and Reset layout in the toolbar's ⋮, so users keep their own columns, order and widths (new DG-17). As in production.

## 1.5 · 2026-12-03

- Dialog and drawer: forms with one or two fields now open in a drawer, like larger forms (DLG-03, on trial). Dialogs are for confirmations (DLG-04) and for opening a larger object inside another task (new DLG-08). DIA-05 and the principle updated to match. Decided by the GUI/UX team as a trial.

## 1.4 · 2026-12-03

- DataGrid toolbar: 1.2 is reversed. The add action and other action buttons always sit to the left of the standard icons (DG-15, list page pattern). Decided by the GUI/UX team.

## 1.2 · 2026-12-03

- DataGrid toolbar: the list's main action (text button with +) now sits at the far right, after the standard icons and ⋮ (DG-15, list page pattern). Decided by the GUI/UX team.

## 1.0 · 2026-12-02

First shared version.
- Guide: foundations, typography, buttons, selection controls, form fields, DataGrid, card, dialog and drawer, alert and snackbar, menus, breadcrumbs, top menu, states, tabs; list page, detail page, edit in drawer, remove with undo, save settings; accessibility and responsiveness.
- Tabs: full-width divider under tabs (TAB-01).
- DataGrid: toolbar inside the table card with the add action, standard icons and search (DG-15, DG-16); footer by data volume, show all under 100 rows and paginate above (DG-04); no page or card title on list pages when breadcrumbs or tabs name the list (DG-07).
- MUI theme in `theme/theme.ts`.
