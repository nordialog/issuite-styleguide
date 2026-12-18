# Card (Card / MainCard)

Principle: a card groups content that belongs together under one title. The card is the frame; the content needs no frame of its own.

In production the component is `MainCard` (`components/MainCard.tsx`, built on MUI `Card` + `CardHeader` + `CardContent`). Without MainCard: `cardSx` from [`theme/theme.ts`](../../theme/theme.ts).

## When

| ID | Rule | Status |
|---|---|---|
| CRD-01 | Use cards to split a detail page or a dashboard into distinct parts (Overview, Registers, Contact). | Adopted |
| CRD-02 | No card around the page's whole content when there is only one part. A list page with one table has one card around the table, not cards in cards. | Proposed |
| CRD-03 | Never a card inside a card. If a card needs sub-parts: `h5` headings or a `Divider` inside the card. | Adopted |

## Look

| ID | Rule | Status |
|---|---|---|
| CRD-10 | Border `1px solid divider`, radius 4px. Light mode: white, no shadow (`border: true, boxShadow: false` on MainCard). | Adopted |
| CRD-17 | Dark mode: the card is a lighter surface than the page. `background.card` (#1e1e1e, MUI elevation 1) on the page's `background.default` (#121212), plus shadow `z1`. MainCard does this itself in dark mode; `cardSx` does the same. A DataGrid in the card is transparent (DG-06) so it shows the card surface. Never `background.paper` as card colour: in dark mode it equals the page. | Adopted (production) |
| CRD-11 | Title at the top left with `variant="h4"` (16px / 500) and the right `component` for the level. | Proposed for production* |
| CRD-12 | Inner padding `p: 2` (16px) in header and content. | Proposed* |
| CRD-13 | A card with a title always has a `Divider` between header and content, whatever the content (fields, text, table or list), so all cards on a page look the same. The content then starts with `p: 2` below the line, or runs edge to edge when it is a table or list (CRD-16). Same as panels behind a side panel icon bar (SPN-05). | Adopted |
| CRD-18 | The header keeps the same height whether or not it has an action or status chip on the right, so the content does not move when one appears. | Proposed |
| CRD-14 | Cards in the same row have equal height (`height: '100%'` in the grid cell). | Proposed |
| CRD-15 | Spacing between cards `gap: 2` (16px) (SPC-04). | Adopted |
| CRD-16 | A table in a card has no border of its own (DG-06). The content runs edge to edge: `content={false}` on MainCard. | Adopted |

\* Production `MainCard` currently uses `variant="h6"` (20px on the production scale) and `p: 2.5` (20px). 20px is outside the spacing scale (SPC-07) and h6 is a different size from the card title in the typography scale (TYP-06). Both must be settled with the team before `MainCard` is changed.

## Actions in the card

| ID | Rule | Status |
|---|---|---|
| CRD-20 | Actions for the whole card sit on the right of the header (`secondary` on MainCard, `action` on CardHeader). | Adopted |
| CRD-21 | At most one visible action in the header (text button or icon button). More actions: one ⋮ menu ([menus](menus.md)). | Proposed |
| CRD-22 | No `variant="contained"` in the card header. The card's actions are secondary to the page's. | Proposed |
| CRD-23 | The whole card is not clickable. Navigation happens with a link or button in the card. | Proposed |
| CRD-24 | **One segmented control everywhere.** When a card switches between variants of its content (My cases / My teams on a dashboard card), use the same segmented quick filter as the DataGrid toolbar (DG-18): `ToggleButtonGroup size="small" exclusive` with `segmentedSx`, neutral grey selected segment, no brand colour. It sits on the right of the header and counts as the header's one action (CRD-21). Never tabs or brand-coloured pill buttons for this. | Adopted |
| CRD-25 | **Open in new tab** only on cards whose content has its own full page (e.g. a worklist or a list of rejected measurements). A quiet `IconButton size="small"` with `OpenInNewOutlined` on the right of the header, aligned with the title: no border, `action.active` icon colour, background only on hover. `aria-label` names the target, tooltip "Open in new tab". Not on cards without a page of their own. When the card also switches variants, the open button is the header's one action (CRD-21) and the segmented control (CRD-24) sits at the top of the content. | Adopted |
| CRD-26 | **Last updated and refresh** in the footer of a card or table, when the data can change while the page is open: at the left, a quiet `IconButton size="small"` with `Refresh` (tooltip and `aria-label` "Refresh", BTN-06), then "Updated DD.MM.YYYY HH:mm" in `body2`, `text.secondary`, without seconds. Never a blue text button "Refresh" or a separate "Last updated" line. A count or pagination stays on the right. Same in a DataGrid footer (DG-21). Exception: in a table edited in place where users refresh as part of editing, Refresh may instead be the first edit action in the toolbar (DG-22), as an icon button with the time in its tooltip ("Refresh · Updated DD.MM.YYYY HH:mm"), and the footer then has no refresh or time. | Adopted |

```jsx
// Right: last updated and refresh in the footer (CRD-26)
<Stack direction="row" alignItems="center" spacing={0.5}>
  <Tooltip title="Refresh">
    <IconButton size="small" aria-label="Refresh" onClick={refresh}><Refresh fontSize="small" /></IconButton>
  </Tooltip>
  <Typography variant="body2" color="text.secondary">Updated 15.12.2026 08:54</Typography>
</Stack>

// Wrong: blue text button on the right, seconds in the time
<Typography variant="body2">Last updated 15.12.2026 08:52:05</Typography>
<Button startIcon={<Refresh />}>Refresh</Button>
```

```jsx
// Right (production)
<MainCard title="Registers" secondary={<Button size="small">Edit</Button>} content={false}>
  <DataGrid … sx={gridInCardSx} />
</MainCard>

// Right (without MainCard, cardSx from theme/theme.ts)
<Box sx={cardSx}>
  <Box sx={{ display: 'flex', alignItems: 'center', p: 2 }}>
    <Typography variant="h4" component="h2" sx={{ flex: 1 }}>Contact</Typography>
    <MoreMenu items={…} />
  </Box>
  <Box sx={{ px: 2, pb: 2 }}>…</Box>
</Box>

// Wrong: shadow, custom title size, card in card, two filled buttons in the header
<Paper elevation={3} sx={{ p: '18px' }}>
  <Typography sx={{ fontSize: 18, fontWeight: 700 }}>Contact</Typography>
  <Button variant="contained">Edit</Button><Button variant="contained">Export</Button>
  <Card>…</Card>
</Paper>
```

## Check before PR

- [ ] Border, no shadow in light mode, no card in card
- [ ] Dark mode: card surface `background.card`, visibly lighter than the page (CRD-17)
- [ ] Title `h4`, actions on the right of the header, at most one visible
- [ ] Divider under the header in every card with a title (CRD-13); header height does not change with or without an action or chip (CRD-18)
- [ ] Variants of the card's content switch with the DG-18 segmented control, not tabs (CRD-24)
- [ ] Open in new tab only where the content has its own page, as a quiet icon button without border (CRD-25)
- [ ] Last updated and refresh as icon button plus "Updated DD.MM.YYYY HH:mm" at the left of the footer (CRD-26)
- [ ] Table in a card without its own border
