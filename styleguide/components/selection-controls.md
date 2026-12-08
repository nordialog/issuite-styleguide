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


## Check before PR

- [ ] Every multi-select has a checkbox in front of each option (SEL-08)
