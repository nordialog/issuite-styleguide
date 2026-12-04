# Pattern: quick view in a large dialog (PAT-8)

Status: Proposed

Use to look at and make small changes to a larger object (a case, a task) from a list or a dashboard card, without losing your place. The full detail page is one click away. Builds on DLG-08.

**Where to use it (Adopted):** the list where the object lives opens the full page on click, because there the object is the work itself (Case Management for cases, the task list for tasks). Everywhere else, where the object is background information and the user should stay where they are (dashboard cards, customer card, metering point, other lists), clicking opens the quick view.

1. Clicking the object's ID or title opens a large `Dialog maxWidth="lg" fullWidth`. The link keeps its `href` to the detail page, so Ctrl/Cmd-click and middle-click still open the page in a new tab.
2. Header row: on the left a breadcrumb of where the object belongs, ending with its ID: "Metering / Equipment & access / CM-10207" (`body2`; the path in `text.secondary` with ` / ` between the parts, the ID last as a link to the detail page). A copy icon right after the ID, vertically centred with the text (`ContentCopy` 16px in a small `IconButton`, tooltip "Copy case ID", which changes to "Copied" after a click, as for the metering point ID). The title is not a link: the ID is the one link to the page. On the right: a neutral text button with the icon first, "Open case" (`<Button color="inherit" startIcon={<OpenInNew />} href>`, `text.primary`, the same style as toolbar actions, DG-15), then Close as an icon button with tooltip (BTN-06).
3. Title of the object below the header, as the dialog title (20px / 500).
4. Two columns. Left, wide: description and activity (comments, newest first, with "Add a comment…" on top; Save and Cancel appear when there is text). Right, about `20rem`, framed with `border: 1, borderColor: 'divider'`: the fields that are often changed (status, priority, assignee, due date) as small outlined fields with the label in the outline, then read-only values (label `text.secondary` above value), then created/updated as `caption` in `text.secondary`. Below `md` the columns stack.
5. Each field is saved when it changes. No Save button for the fields. A snackbar confirms it in the past tense ("Status changed to In progress", SNB-03). The list behind the dialog shows the change at once.
6. "Assign to me" as a small text button under the assignee field when the object is not yours.
7. Esc and clicking outside close the dialog. No dialog on top of it (DIA-05).
8. Keep it to what is needed for a quick change. Everything else (attachments, tasks, e-mail, history) lives on the detail page.

When not to use: a small item with a few fields (use a drawer, PAT-3); a process in steps (DLG-07).
