`TimePicker` edits a time with a segmented field and a popover stepper. Use it when the time is part of a form and the reader may prefer either typing or selecting the hour, minute, and optional second.

## Usage

```svelte
<TimePicker bind:value label="Meeting time" />
```

`value` is an `@internationalized/date` `Time`. Set `hourCycle` to 12 or 24, and `granularity` to `hour`, `minute`, or `second`. `minValue` and `maxValue` constrain the accepted time, while `error` and `hint` provide the shared field wiring.

## Accessibility

The visible label is connected to the segmented field. The popover controls have explicit increase/decrease labels, and the segmented field supports keyboard entry. Keep the chosen hour cycle consistent with the surrounding product.

## Related

Use `DatePicker` for the date portion and `TimeAgo` for passive time display.
