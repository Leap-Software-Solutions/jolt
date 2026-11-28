`TextareaField` combines a visible label, hint, error text, and a multi-line textarea. Use it for descriptions, comments, and other longer free-form values.

## Usage

```svelte
<TextareaField label="Notes" rows={4} bind:value />
```

The wrapper passes the shared id and error wiring to the textarea and keeps `rows`, `maxlength`, `readonly`, and `required` on the native control.

## Accessibility

The visible label is the accessible name; the hint and error are connected through `aria-describedby`. Set `rows` to a size that avoids a cramped first view, and keep the error text specific.

## Related

Use `TextField` for single-line values and `InlineEdit` for editing an existing string in place.
