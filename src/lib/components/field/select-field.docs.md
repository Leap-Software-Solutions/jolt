`SelectField` combines a visible label, hint, error text, and the `Select` control. Use it for form selects that need Jolt's shared field layout and validation wiring.

## Usage

```svelte
<SelectField label="Status" items={statuses} bind:value />
```

The wrapper owns the label and description ids, passes the error to the control, and exposes `aria-invalid` while the error is present. Use `placeholder`, `item`, `selected`, and `empty` for the same customisation points as `Select`.

## Accessibility

The visible label is the accessible name. Keep the hint supplementary and put the failure reason in `error`; both are connected to the select through `aria-describedby`.

## Related

Use `Select` for a bare control and `Combobox` when the list needs filtering.
