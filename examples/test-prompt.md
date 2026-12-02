# Test prompt: metering point list

Use this to try the style guide in an AI tool (ChatGPT, Claude, Copilot, Lovable, v0 …) and to compare tools. Upload [`styleguide-all.md`](../styleguide-all.md) (or give the tool the link below), then paste the prompt.

Link to the combined file: https://raw.githubusercontent.com/nordialog/issuite-styleguide/main/styleguide-all.md

## Prompt

```text
Follow the attached IS Suite style guide (styleguide-all.md) for all UI. If it is not attached, read it here:
https://raw.githubusercontent.com/nordialog/issuite-styleguide/main/styleguide-all.md

Build a "Metering points" list page in React + MUI with the IS Suite theme (makeTheme from the guide's theme/theme.ts):
- Breadcrumbs: Home / Metering points.
- Tabs: Active and Inactive.
- A card with a DataGrid (free MUI X DataGrid) with the columns GSRN, Address, Grid area, Meter type, Last reading, Status.
- 15 rows of realistic, clearly fake Norwegian data (18-digit GSRN starting with 7070575, Norwegian street addresses and postcodes, short grid area codes).
- The grid's toolbar inside the card (rule DG-15): an "Add metering point" text button with +, then the standard Columns, Filters, Density, Export and Search icons (search expands from the icon), then ⋮. No search field or button above the table.
- Clicking a row opens a drawer where the metering point can be edited (Save and Cancel).
- A light/dark mode toggle.
- At the end of your answer, list the rule IDs from the guide you applied, and any you deviated from with the reason.

Delivery:
- Deliver ONE self-contained index.html that opens by double-clicking it
  (load React, MUI and Emotion from esm.sh or unpkg; no build step, no local server).
- If your tool has a live preview/artifact, also show it there.
- If a build step is truly unavoidable, give the exact commands
  (e.g. npm install && npm run dev) and the URL to open.
- Before you answer, verify the page actually renders (not a blank page).
```

## What to look for

Open the result, then check:

- [ ] **It renders**, from a double-click on `index.html` or in the tool's preview. A blank page is a fail; ask the tool to fix it once.
- [ ] **Colours and type** look like IS Suite: blue primary `#0e6498`, Roboto, 14px body text, no bold except headings (CLR, TYP).
- [ ] **Card**: a 1px border, no shadow; the DataGrid has no border of its own inside the card (CRD, DG).
- [ ] **Toolbar** inside the table card: "+ Add metering point" as a text button, then Columns, Filters, Density, Export, Search and ⋮. Nothing above the table except breadcrumbs and tabs, no page or card title (DG-15, DG-16).
- [ ] **Drawer buttons**: Cancel is a text button left of Save, both at the right (BTN-04, BTN-10).
- [ ] **Text**: sentence case everywhere ("Add metering point", not "ADD" or "Add Metering Point") (BTN-17, TYP-07).
- [ ] **Empty values** shown as `–`, not "N/A" or "None" (EMP-01).
- [ ] **Grid**: columns fit their content, all 15 rows shown with the count in the footer and no pagination (DG-04), no decoration such as coloured dots (DG).
- [ ] **Dark mode** works and text stays readable.
- [ ] **Rule list** at the end: the tool names rule IDs, and explains any deviation.

Write down which tool and model you used, and which points failed. If the same rule fails across tools, the guide is probably unclear there.
