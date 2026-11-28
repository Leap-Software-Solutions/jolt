`Checkbox` is a combined checkbox with an optional visible label and description. Use it for independent binary choices and for selecting multiple items from a list.

## Usage

```svelte
<Checkbox label="Email me a summary" bind:checked />
```

Set `indeterminate` for a parent control whose children are partially selected. The control supports `required`, `name`, and `value` for native form submission, and `invalid`/`describedBy` for validation wiring.

## Accessibility

The visible label is the accessible name; do not duplicate it with an `aria-label`. Use `description` for persistent guidance and reserve error text for validation. The checkbox exposes checked, unchecked, and indeterminate states.

## Related

Use `CheckboxField` when the checkbox is part of a form with validation. Use `RadioGroup` when exactly one option can be selected.
