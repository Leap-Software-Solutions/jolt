`MultiSelect` is a searchable multiple-selection control with removable chips. Use it when readers need to choose several values from a longer list.

## Usage

```svelte
<MultiSelect
	items={engineers}
	bind:values
	getKey={(engineer) => engineer.id}
	getLabel={(engineer) => engineer.name}
	ariaLabel="Assign engineers"
/>
```

Selection is controlled through `values`; `onValuesChange` receives the selected items. Use `onSearch` for remote filtering, or let the component filter locally by `getLabel`. `loading` and `empty` cover the result states.

## Accessibility

Each chip has a labelled remove button. Provide `ariaLabel` or connect the input through `id` and `describedBy`. The input keeps focus and exposes disabled and invalid states; the chips remain separate from the text entry target.

## Related

Use `Select` for one value, `Combobox` for searchable single selection, and `TagsInput` for free-form strings.
