`Switch` toggles a setting immediately. Use it when the change takes effect without a separate save action; use a checkbox when the value is submitted with a form.

## Usage

```svelte
<Switch label="Email notifications" bind:checked />
```

The visible label is the primary accessible name. `description` adds persistent guidance, while `required`, `name`, and `value` support native form submission.

## Accessibility

The switch exposes its checked state and toggles with Space or Enter. Keep the label stable and avoid using a switch for a destructive or irreversible action. Use `Checkbox` when the choice is part of a batch that will be saved later.

## Related

Use `Checkbox` for multi-select and form state, `Toggle` for a pressed toolbar control, and `RadioGroup` for mutually exclusive settings.
