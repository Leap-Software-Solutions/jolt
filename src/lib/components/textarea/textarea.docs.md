`Textarea` is the native multi-line input primitive with Jolt's visual treatment. Use it when the surrounding form owns the label, hint, and error markup; otherwise prefer `TextareaField`.

## Usage

```svelte
<Textarea aria-label="Notes" rows={4} bind:value />
```

Native attributes pass through, and `ref` is bindable. Set `rows` to a comfortable initial height and let the field grow or scroll according to the surrounding layout.

## Accessibility

Always provide an accessible name through a visible label or `aria-label`. Use `aria-invalid` and `aria-describedby` for validation, or use `TextareaField` to get that wiring automatically.

## Related

Use `TextareaField` for labelled forms and `InlineEdit` for editing an existing string in place.
