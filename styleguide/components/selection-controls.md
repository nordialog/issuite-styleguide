# Selection controls

Principle: pick the control from whether the user picks one or several, how many options there are, and whether the change takes effect at once. The selected options should stay visible.

| ID | Need | MUI | Status |
|---|---|---|---|
| SEL-01 | One setting on/off that takes effect immediately | `<Switch>` with `FormControlLabel` | Adopted |
| SEL-02 | Exactly one of 2–5 options | Your choice, by room and layout: `<RadioGroup>` with a `FormLabel` heading when there is room and seeing all options helps, or `<TextField select>` where radio buttons would be awkward (filter rows, toolbars, narrow panels, editing inside a table cell such as Measured/Estimated) | Adopted |
| SEL-03 | Several of up to about 8 options, independent choices, or confirming one choice | `<Checkbox>` with `FormControlLabel`, all visible | Adopted |
| SEL-04 | One of 6–15 options | `<TextField select>` | Adopted |
| SEL-05 | One of over 15 options, or several of over 30 | `<Autocomplete>` with search; for several `multiple`, selected options shown as chips | Adopted |
| SEL-06 | Switching view in a toolbar (list/map, day/week) | `<ToggleButtonGroup exclusive size="small">` | Proposed |
| SEL-07 | No `Switch` in a form that must be saved. Use `Checkbox` there; `Switch` means "takes effect now". | – | Adopted |
| SEL-08 | Every `<Autocomplete multiple>` shows a `<Checkbox size="small">` in front of each option, checked for selected options. A light row background alone is too hard to see. The menu stays open while the user picks (`disableCloseOnSelect`). | – | Adopted |
| SEL-09 | A framed group of checkboxes or radio buttons is a `fieldset` with the group name as `legend` in the frame (notch), like the label of an outlined field. Not a separate heading above the frame. Screen readers then read the group by its name. Use it when the group stands among outlined fields (From/To, selects). Without a frame, use a plain `FormLabel` heading (SEL-02). Not for a single checkbox, and not for a card with mixed content, which gets a card title (TYP-06). | – | Adopted |
| SEL-10 | Several of 9–30 options: checkboxes with the most used options first and the rest behind a "Show more" text button. Options the user has selected stay visible when the list is collapsed. | `<Checkbox>` list + `<Button>` Show more / Show fewer | Adopted |
| SEL-11 | No multi-select in a drop-down (`<TextField select>` with `multiple`). The user cannot see what is selected without opening it. Use SEL-03, SEL-10 or SEL-05 by the number of options. | – | Adopted |
| SEL-12 | A segmented button group (`ToggleButtonGroup`) keeps its natural width and sits at the left, however wide its container is. It is never stretched to full width: a table that fills the width shows more content, a stretched button group shows nothing more and only makes the pointer travel longer. | No `fullWidth`; in a flex column `alignSelf: 'flex-start'` | Adopted |

Size and text of radio buttons and checkboxes in forms: see FRM-13 in [form-fields.md](form-fields.md).

```jsx
// Right
<FormControl>
  <FormLabel>Delivery</FormLabel>
  <RadioGroup value={v} onChange={…}>
    <FormControlLabel value="email" control={<Radio size="small" />} label="Email" />
    <FormControlLabel value="letter" control={<Radio size="small" />} label="Letter" />
  </RadioGroup>
</FormControl>

// Wrong: switch in a form that is saved later, select for two options
<FormControlLabel control={<Switch />} label="Send invoice by email" />
<TextField select label="Active"><MenuItem>Yes</MenuItem><MenuItem>No</MenuItem></TextField>
```

### Few options in a filter row (SEL-02)

```jsx
// Right: compact filter row above a list, a select for three options
<Stack direction="row" sx={{ gap: 1 }}>
  <DatePicker label="Date" slotProps={{ textField: { size: 'small' } }} />
  <TextField select size="small" label="Period" value={period} onChange={(e) => setPeriod(e.target.value)}>
    <MenuItem value="day">Day</MenuItem>
    <MenuItem value="week">Week</MenuItem>
    <MenuItem value="month">Month</MenuItem>
  </TextField>
</Stack>

// Wrong: radio buttons in a filter row push the list down
<RadioGroup row value={period} onChange={…}>
  <FormControlLabel value="day" control={<Radio size="small" />} label="Day" />
  <FormControlLabel value="week" control={<Radio size="small" />} label="Week" />
  <FormControlLabel value="month" control={<Radio size="small" />} label="Month" />
</RadioGroup>
```

### Several options (SEL-10, SEL-11, SEL-08)

```jsx
// Right, 9–30 options: the most used first, the rest behind "Show more"; selected options stay visible
const shown = more ? ALL : ALL.filter((s) => COMMON.includes(s) || sensors.includes(s));
<FormGroup>
  {shown.map((s) => (
    <FormControlLabel key={s} label={s}
      control={<Checkbox size="small" checked={sensors.includes(s)} onChange={() => toggle(s)} />} />
  ))}
</FormGroup>
<Button size="small" onClick={() => setMore(!more)}>{more ? 'Show fewer' : `Show more (${ALL.length - shown.length})`}</Button>

// Right, over 30 options: search, chips for the selected, a checkbox in front of each option
<Autocomplete multiple disableCloseOnSelect options={METERS} value={meters} onChange={(e, v) => setMeters(v)}
  renderOption={({ key, ...props }, option, { selected }) => (
    <li key={key} {...props}>
      <Checkbox size="small" checked={selected} sx={{ p: 0, mr: 1.5 }} />
      {option}
    </li>
  )}
  renderInput={(params) => <TextField {...params} label="Meters" />} />

// Wrong: multi-select in a drop-down, the selection is hidden
<TextField select label="Sensor" value={sensors} slotProps={{ select: { multiple: true } }}>
  {SENSORS.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
</TextField>
```

### Segmented button group (SEL-12)

```jsx
// Right: natural width, at the left
<ToggleButtonGroup size="small" exclusive value={period} onChange={onPeriod} aria-label="Period" sx={{ ...segmentedSx, alignSelf: 'flex-start' }}>
  <ToggleButton value="day">Yesterday</ToggleButton>
  <ToggleButton value="week">Last week</ToggleButton>
</ToggleButtonGroup>

// Wrong: the buttons stretch with the card
<ToggleButtonGroup size="small" exclusive fullWidth value={period} onChange={onPeriod} aria-label="Period" sx={segmentedSx}>…</ToggleButtonGroup>
```

### Framed group with legend (SEL-09)

```jsx
// Right: the group name sits in the frame, like the label of an outlined field
<FormControl component="fieldset"
  sx={{ m: 0, minWidth: 0, border: 1, borderColor: 'inputBorder', borderRadius: 1, px: 1.5, pt: 0.5, pb: 1 }}>
  <FormLabel component="legend" sx={{ typography: 'caption', color: 'text.secondary', px: 0.5, ml: -0.5 }}>Sensor</FormLabel>
  <FormGroup>
    <FormControlLabel control={<Checkbox size="small" />} label="Active import" />
    <FormControlLabel control={<Checkbox size="small" />} label="Active export" />
  </FormGroup>
</FormControl>

// Wrong: heading above a box, the group has no name for screen readers
<Typography variant="body2" color="text.secondary">Sensor</Typography>
<Box sx={{ border: 1, borderColor: 'divider', borderRadius: 1, p: 1 }}>
  <FormControlLabel control={<Checkbox size="small" />} label="Active import" />
  <FormControlLabel control={<Checkbox size="small" />} label="Active export" />
</Box>
```

## Check before PR

- [ ] The control fits the number of options: one of 2–5 radio or select, 6–15 select, over 15 autocomplete; several up to about 8 checkboxes, 9–30 checkboxes with "Show more", over 30 autocomplete (SEL-02 to SEL-05, SEL-10),
- [ ] No `<TextField select multiple>` (SEL-11)
- [ ] Every `<Autocomplete multiple>` has a checkbox in front of each option (SEL-08)
- [ ] A framed group of checkboxes or radio buttons has its name as `legend` in the frame, not as a heading above it (SEL-09)
- [ ] Segmented button groups have their natural width at the left, no `fullWidth` (SEL-12)
