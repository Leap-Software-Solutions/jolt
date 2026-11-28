`TextField` combines a visible label, hint, error text, and a native text input. Use it as the default single-line form field.

## Usage

```svelte
<TextField label="Full name" bind:value required />
```

Set `type` for email, number, password, and other native input types. `readonly`, `maxlength`, `autocomplete`, and `inputClass` cover the common form and styling cases without rebuilding the label and description markup.

## Accessibility

The wrapper generates the input and description ids, connects the hint and error with `aria-describedby`, and sets `aria-invalid` when an error is present. The visible label is the accessible name; do not duplicate it with `aria-label` unless the field is intentionally unlabelled.

## Related

Use `TextareaField` for multi-line text, `SelectField` for a fixed list, and `Input` when the surrounding form owns the label.
