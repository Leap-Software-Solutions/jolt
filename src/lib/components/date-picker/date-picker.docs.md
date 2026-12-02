`DatePicker` combines a date trigger with the inline `Calendar` in a popover. Use it for a single date field where the calendar should not take over the page.

## Usage

```svelte
<DatePicker bind:value ariaLabel="Start date" />
```

Pass `minValue` and `maxValue` to constrain the available dates. The trigger shows the selected date or the placeholder; `open` is bindable for controlled popovers. Use `class` for the trigger and `calendarClass` for the calendar.

## Accessibility

Provide an `ariaLabel` or an external label. The trigger and calendar support keyboard navigation, and the selected date is exposed through the native date model. Use `calendarLabel` to identify the popover calendar independently.

## Related

Use `Calendar` when the date grid should stay visible and `DateRangePicker` for a start and end date.
