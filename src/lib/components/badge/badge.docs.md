`Badge` is a compact label or count. Use it for statuses, categories, and counts where the value should sit inline with text or in a table cell.

## Usage

```svelte
<Badge label="Active" variant="success" />
<Badge count={12} maxCount={99} />
```

`Badge` is deliberately text-first and takes either `label` or `count`, never both. Use the semantic `neutral`, `info`, `success`, `warning`, and `danger` tones for status; use `secondary`, `outline`, or `brand` for non-status labels. `dot` adds a decorative status marker.

## Accessibility

Status is communicated by the label as well as the colour. The dot is decorative; do not use it without a text label. Counts are announced as text and use tabular numerals for alignment.

## Related

Use `SeverityDot` for dense severity columns, `Badge` with `dot` for a compact status row, and `UserChip` when the status belongs to a person.
