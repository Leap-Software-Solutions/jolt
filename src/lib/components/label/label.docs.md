`Label` renders a native label with Jolt's typography. Pair it with a form control by setting the label's `for` attribute to the control id.

## Usage

```svelte
<Label for="project-name">Project name</Label>
<Input id="project-name" />
```

The component passes native label attributes through and supports `class` for layout. Prefer the field wrappers when the label needs a hint, error, or generated id.

## Accessibility

A visible label should be associated with its control through `for`, or the control should be nested inside the label. Avoid using a label as a heading without also preserving the control association.

## Related

Use `TextField`, `TextareaField`, `SelectField`, or `CheckboxField` when the label and validation belong together.
