`CheckboxField` adds form-level description and error handling to a visible checkbox. Use it when the checkbox participates in a validated form; use the standalone `Checkbox` for simple settings.

## Usage

```svelte
<CheckboxField
	label="Accept the terms"
	description="You can change this later."
	error={errors.accept}
	bind:checked
/>
```

The wrapper generates the label and description ids, connects the description with `aria-describedby`, and exposes the error with `role="alert"` and `aria-invalid`.

## Accessibility

Prefer a visible label over an `aria-label`. Keep the description supplementary; put the failure reason in `error` so it is announced and connected to the control.

## Related

Use `Checkbox` for an unvalidated control and `RadioGroup` when the choices are mutually exclusive.
