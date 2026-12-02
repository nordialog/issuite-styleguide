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
