# Date picker

Principle: a date field looks like every other field. The calendar icon is a quiet hint, not a black block.

## Rules

| ID | Rule | Status |
|---|---|---|
| DTP-01 | Use MUI X `DatePicker` for a date and `DateTimePicker` for a date with time (`@mui/x-date-pickers`, the free MIT package is enough). Not `<TextField type="date">` or `type="datetime-local"`: the browser's own field looks different in every browser. | Adopted |
| DTP-02 | The calendar icon is outlined `CalendarMonthOutlined` at 20px (`fontSize="small"`) in `action.active`. Never a filled icon (`Event`, `CalendarToday`) and never black or `text.primary`. Set it once in the theme (`slots.openPickerIcon` on `MuiDatePicker` and `MuiDateTimePicker`), not per field. | Adopted |
| DTP-03 | Format `DD.MM.YYYY` for a date and `DD.MM.YYYY HH:mm` (24-hour) for date and time. No seconds unless the domain needs them, e.g. timestamps of meter readings shown for checking; then `DD.MM.YYYY HH:mm:ss`. Set it in the theme. | Adopted |
| DTP-04 | Same size, border and label as the other fields in the form (FRM-*): `size="small"` in toolbars, search cards and side panels, default size in drawers and dialogs, label in the outline. Width about `11rem` for a date and `13rem` for date and time (FRM-04). | Adopted |
| DTP-05 | Weeks in the calendar start on Monday. With dayjs use `adapterLocale="en-gb"` (English text, Monday first). | Adopted |
| DTP-06 | A half-typed date is not a value: do not clear the field or show an error while the user types. Validate on submit and blur (FRM-06). | Adopted |

```tsx
// Right: theme sets icon and format once (DTP-02, DTP-03)
import CalendarMonthOutlined from '@mui/icons-material/CalendarMonthOutlined';
const PickerIcon = (props) => <CalendarMonthOutlined {...props} fontSize="small" sx={{ color: 'action.active' }} />;

components: {
  MuiDatePicker: { defaultProps: { format: 'DD.MM.YYYY', slots: { openPickerIcon: PickerIcon } } },
  MuiDateTimePicker: { defaultProps: { format: 'DD.MM.YYYY HH:mm', ampm: false, slots: { openPickerIcon: PickerIcon } } },
}

<LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="en-gb">
  <DateTimePicker label="Valid from" value={from} onChange={setFrom} slotProps={{ textField: { size: 'small', required: true } }} />
</LocalizationProvider>

// Wrong: filled black icon, seconds, browser field
<DateTimePicker label="Valid from" format="DD.MM.YYYY HH:mm:ss" slots={{ openPickerIcon: EventIcon }} />
<TextField type="datetime-local" label="Valid from" />
```

## Check before PR

- [ ] `DatePicker` / `DateTimePicker`, no `type="date"` or `type="datetime-local"` (DTP-01)
- [ ] Calendar icon outlined, 20px, `action.active`, set in the theme (DTP-02)
- [ ] `DD.MM.YYYY` or `DD.MM.YYYY HH:mm`; seconds only when the domain needs them (DTP-03)
- [ ] Same height and border as the fields next to it (DTP-04)
- [ ] Calendar starts on Monday (DTP-05)
