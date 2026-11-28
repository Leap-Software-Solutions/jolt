`Select` is a typed single-select control. Use it for a short, fixed list where the options do not need filtering.

## Usage

```svelte
<Select items={statuses} bind:value ariaLabel="Status" />
```

Items are `{ value, label, disabled? }`; pass `getKey` when values are objects. The trigger can render a custom `selected` snippet, and the content can use `item` and `empty` snippets. `open`, `align`, and `side` control the popover.

## Accessibility

Provide `ariaLabel` or connect the select to a visible field label through `id`. The trigger, listbox, and items are keyboard-operable, and the selected value is announced. Use `invalid` and `describedBy` for form validation.

## Related

Use `Combobox` when the list needs search, `MultiSelect` for several values, and `SelectField` when the form needs the shared label and error layout.
