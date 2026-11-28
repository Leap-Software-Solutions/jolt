`Progress` shows completion against a known range. Use it for uploads, imports, or other work with measurable progress; use `Loader` or `Skeleton` when progress is unknown.

## Usage

```svelte
<Progress value={64} label="Import progress" />
```

Set `min` and `max` for a custom range. `showValue` adds a visible percentage, and `formatValue` can replace the default formatting. Set `value={null}` for an indeterminate state.

## Accessibility

The root exposes progress semantics, and the visible label is connected to the control. Keep `label` descriptive and avoid announcing every small increment.

## Related

Use `Stepper` for discrete stages, `MetricTile` for a summary value, and `Loader` for indeterminate waiting.
