# Chip

Principle: a chip marks something the user should notice or can remove; ordinary properties stay plain text.

## Rules

| ID | Rule | Status |
|---|---|---|
| CHP-01 | A chip has one of three jobs: a **status** (Active, Planned, Bankrupt), a **removable value** (a search criterion, a selected option, SEL-05) or a **count** (in a quick filter, DG-18). Ordinary properties such as customer type, category or a date stay plain text, not chips. | Proposed |
| CHP-02 | A status chip is `<Chip size="small" variant="outlined" color=…>`. Filled only to single out one value in a set of chips of the same kind (for example the master role among several roles). | Proposed |
| CHP-03 | Status colour follows the meaning, the same everywhere: `success` = active, current, OK; `primary` = planned, scheduled, information; `warning` = needs attention (hidden, campaign, deviation); `error` = stops normal work (bankrupt, closed, blocked); `default` (grey) = neutral label. Never a colour only to make it stand out. | Proposed |
| CHP-04 | Use chips for what deviates. A status that most rows or objects have (Active on nearly every customer) is not shown as a chip, so the chips that do appear carry weight. | Proposed |
| CHP-05 | The same status chip appears everywhere the object is listed: next to the name in the page header, in search hits and in recently viewed lists. Put it right after the name. | Proposed |
| CHP-06 | Removable values are `<Chip size="small">` (filled, default colour) with `onDelete`; clicking the chip opens what it came from (PAT-7). | Proposed |
| CHP-07 | Size and shape come from the theme: no own `height`, padding or font size (STY-04). The label is short (one or two words), sentence case, with no icon unless the chip is abbreviated and needs a tooltip. | Proposed |

```jsx
// Right: status next to the name, outlined, colour by meaning
<Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
  <Typography variant="h5" component="h1">Inderøy Trelast AS</Typography>
  <Chip size="small" variant="outlined" color="error" label="Bankrupt" />
</Stack>

// Wrong: a plain property as a chip, own height
<Chip size="small" color="primary" label="Business" sx={{ height: 22 }} />
```

## Check before PR

- [ ] Every chip is a status, a removable value or a count; properties stay text (CHP-01)
- [ ] Status chips are small and outlined, filled only to single one out (CHP-02)
- [ ] Colour follows the meaning table, also across pages (CHP-03)
- [ ] Only deviating statuses get a chip (CHP-04)
- [ ] The status chip shows in header, search hits and recent lists alike (CHP-05)
- [ ] No own height, padding or font size on the chip (CHP-07)
