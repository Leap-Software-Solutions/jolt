`DescriptionList` renders label/value metadata as a semantic description list. Use it for record details, settings summaries, and side panels.

## Usage

```svelte
<DescriptionList
	items={[
		{ label: 'Endpoint', value: 'https://api.example.com/v1', copyable: true },
		{ label: 'Region', value: 'eu-west-1' },
	]}
/>
```

Use `layout="stacked"` for narrow panels, `loading` for skeleton rows, and `value` snippets for custom renderings. `copyValue` supplies plain text when the visible value is not the value that should be copied.

## Accessibility

The component preserves the description-list semantics, and copy actions are labelled. Keep labels short and values complete; avoid relying on colour or truncation for critical metadata.

## Related

Use `Table` for multi-row data, `Timeline` for time-ordered events, and `Card` when the metadata needs a container.
