`SeverityDot` is a compact severity indicator for dense rows and table cells. It pairs a semantic tone with a distinct glyph so severity is not communicated by colour alone.

## Usage

```svelte
<SeverityDot severity="critical" />
<SeverityDot severity="high" showLabel />
```

Set `showLabel` when the column has room for the visible severity text. The `label` prop overrides the default wording without changing the severity tone.

## Accessibility

The icon has an accessible label, and `showLabel` adds visible text. Keep one severity vocabulary across the product; do not use colour as the only distinction in custom layouts.

## Related

Use `Badge` for general status labels and `Alert` when a severity needs explanation or a recovery action.
