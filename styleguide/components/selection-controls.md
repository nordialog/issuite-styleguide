# Selection controls

Principle: pick the control from how many options there are and whether the change takes effect at once.

| ID | Need | MUI | Status |
|---|---|---|---|
| SEL-01 | One setting on/off that takes effect immediately | `<Switch>` with `FormControlLabel` | Adopted |
| SEL-02 | Exactly one of 2–5 options, all visible | `<RadioGroup>` with a `FormLabel` heading | Adopted |
| SEL-03 | Several independent choices, or confirming one choice | `<Checkbox>` with `FormControlLabel` | Adopted |
| SEL-04 | One of 6–15 options | `<TextField select>` | Proposed |
| SEL-05 | One or more of many (over 15), or search | `<Autocomplete>` (`multiple` for several) | Proposed |
| SEL-06 | Switching view in a toolbar (list/map, day/week) | `<ToggleButtonGroup exclusive size="small">` | Proposed |
| SEL-07 | No `Switch` in a form that must be saved. Use `Checkbox` there; `Switch` means "takes effect now". | – | Adopted |
| SEL-08 | Every multi-select (`<TextField select>` with `multiple`, or `<Autocomplete multiple>`) shows a `<Checkbox size="small">` in front of each option, checked for selected options. A light row background alone is too hard to see. The menu stays open while the user picks (`disableCloseOnSelect` on Autocomplete). | – | Adopted |
| SEL-09 | A framed group of checkboxes or radio buttons is a `fieldset` with the group name as `legend` in the frame (notch), like the label of an outlined field. Not a separate heading above the frame. Screen readers then read the group by its name. Use it when the group stands among outlined fields (From/To, selects). Without a frame, use a plain `FormLabel` heading (SEL-02). Not for a single checkbox, and not for a card with mixed content, which gets a card title (TYP-06). | – | Adopted |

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

### Multi-select with checkboxes (SEL-08)

```jsx
// Right: a checkbox shows which options are selected
<TextField select label="Sensor" value={sensors} onChange={(e) => setSensors(e.target.value)}
  slotProps={{ select: { multiple: true, renderValue: (v) => v.join(', ') } }}>
  {SENSORS.map((s) => (
    <MenuItem key={s} value={s} dense>
      <Checkbox size="small" checked={sensors.includes(s)} sx={{ p: 0, mr: 1.5 }} />
      <ListItemText primary={s} />
    </MenuItem>
  ))}
</TextField>

<Autocomplete multiple disableCloseOnSelect options={SENSORS} value={sensors} onChange={(e, v) => setSensors(v)}
  renderOption={({ key, ...props }, option, { selected }) => (
    <li key={key} {...props}>
      <Checkbox size="small" checked={selected} sx={{ p: 0, mr: 1.5 }} />
      {option}
    </li>
  )}
  renderInput={(params) => <TextField {...params} label="Sensor" />} />

// Wrong: selected options only get a light background
<TextField select label="Sensor" value={sensors} slotProps={{ select: { multiple: true } }}>
  {SENSORS.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
</TextField>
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

- [ ] Every multi-select has a checkbox in front of each option (SEL-08)
- [ ] A framed group of checkboxes or radio buttons has its name as `legend` in the frame, not as a heading above it (SEL-09)
