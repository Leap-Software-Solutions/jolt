`Input` is the native single-line input primitive with Jolt's visual treatment. Use it when the surrounding form owns the label, hint, and error markup; otherwise prefer `TextField`.

## Usage

```svelte
<Input aria-label="Email address" type="email" placeholder="ada@example.com" />
```

Native attributes such as `type`, `name`, `autocomplete`, and `disabled` pass through. `ref` is bindable for focus management and integration with form libraries.

## Accessibility

Always provide an accessible name through a visible label or `aria-label`. Use `aria-invalid` and `aria-describedby` when the input participates in validation, or use `TextField` to get that wiring automatically.

## Related

Use `TextField` for labelled forms, `Textarea` for multi-line text, and `InputOTP` for fixed-length numeric codes.
