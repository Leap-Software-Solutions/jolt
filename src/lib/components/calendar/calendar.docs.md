`Calendar` renders an inline date grid with single, multiple, and range selection. Use it when the calendar should remain visible in the page; use `DatePicker` or `DateRangePicker` when the calendar belongs in a popover trigger.

## Usage

```svelte
<Calendar bind:value calendarLabel="Start date" />
```

The `type` prop switches the bound value shape: a single `DateValue`, an array for `multiple`, or a `{ start, end }` range. Set `minValue`, `maxValue`, and `minDays`/`maxDays` to constrain selection, and `numberOfMonths` for wider panels. The inline month/year picker is included.

## Accessibility

The calendar is keyboard-operable and announces the selected date. Provide `calendarLabel` when the visible context does not identify the calendar. Disabled dates are exposed to assistive technology rather than only being styled as unavailable.

## Related

Use `DatePicker` for a single form field and `DateRangePicker` for a reporting period. `TimePicker` handles the time portion separately.
