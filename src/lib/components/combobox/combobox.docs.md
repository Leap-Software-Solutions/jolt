`Combobox` is a searchable single-select control built on typed items. Use it when the option list is long enough that filtering is useful, or when the consumer supplies remote search results.

## Usage

```svelte
<Combobox
	items={engineers}
	bind:value
	getKey={(engineer) => engineer.id}
	getLabel={(engineer) => engineer.name}
	ariaLabel="Assign engineer"
/>
```

Pass `onSearch` to own filtering; otherwise the component filters locally by `getLabel`. Set `creatable` and `createItem` to turn the current query into a new value. Set `clearable` to show a clear action once a value is selected; customise its accessible name with `clearLabel`. `loading`, `empty`, and `item` cover the result states and item rendering.

## Accessibility

Provide `ariaLabel` when there is no external label, or connect the input with `id` and `describedBy`. The trigger has its own label through `triggerLabel`. Invalid and disabled states are exposed on the input.

## Related

Use `Select` for a short fixed list, `MultiSelect` when several values can be selected, and `Combobox` plus a field wrapper when the form needs shared label and error layout.
