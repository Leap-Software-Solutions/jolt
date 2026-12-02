`DateRangePicker` selects a start and end date through a popover calendar. Use it for reporting periods, filters, and scheduling ranges.

## Usage

```svelte
<DateRangePicker bind:value ariaLabel="Reporting period" />
```

The bound value is `{ start, end }`; either side can be empty while the reader is choosing. Set `numberOfMonths`, `minValue`, `maxValue`, and `minDays`/`maxDays` to shape the allowed range. Use `class` for the trigger and `calendarClass` for the calendar.

## Accessibility

Provide an `ariaLabel` or an external label. The trigger announces the selected range, and the calendar remains keyboard-operable. Keep the visible date format consistent with the rest of the product.

## Related

Use `DatePicker` for a single date, `Calendar` for a persistent range grid, and `TimePicker` when the range also needs a time of day.
