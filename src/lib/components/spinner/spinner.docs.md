`Spinner` is a compact circular activity indicator. Use it inline with a label, inside a button, or in a status row.

## Usage

```svelte
<Spinner label="Saving" />
```

The `sm`, `default`, and `lg` sizes are tuned for inline text, buttons, and standalone status regions. The spinner inherits `currentColor`, so place it in the text colour that fits the surface.

## Accessibility

The spinner has `role="status"` and an accessible `label`. When it appears beside a visible loading message, keep the label specific rather than duplicating “Loading”.

## Related

Use `Loader` for the three-dot treatment and `Skeleton` when the eventual content shape matters.
