`Slider` selects a numeric value or range with a draggable thumb. Use it for approximate settings where the relative position matters more than precise entry.

## Usage

```svelte
<Slider bind:value min={0} max={100} label="Brightness" />
```

Set `type="range"` and bind `value` to a two-item array for a range. `step`, `orientation`, `showValue`, and `formatValue` cover common variations. For exact values in forms, pair the slider with a numeric input or use a different control.

## Accessibility

The slider is keyboard-operable with arrow, Home, and End keys. Provide a visible `label` or `ariaLabel`; keep `showValue` enabled when the exact value matters. The range has two independently labelled thumbs.

## Related

Use `Progress` for non-interactive completion and `MetricTile` for a summary value.
