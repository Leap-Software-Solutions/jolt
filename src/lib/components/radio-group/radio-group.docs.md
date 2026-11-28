`RadioGroup` presents mutually exclusive choices with optional descriptions. Use it when all options should be visible and the reader needs to compare them before choosing.

## Usage

```svelte
<RadioGroup items={plans} bind:value ariaLabel="Plan" />
```

Items are `{ value, label, description?, icon?, disabled? }`. Use `orientation="horizontal"` for short labels and a vertical layout when descriptions need room. The component supports `required`, `readonly`, `name`, and `loop`.

## Accessibility

The group has an accessible name through `ariaLabel` or an external field label. Each option exposes its label and description, and arrow-key navigation follows the orientation and loop settings.

## Related

Use `Select` when the list is long, `Checkbox` when several choices can be selected, and `ToggleGroup` for independent pressed states.
