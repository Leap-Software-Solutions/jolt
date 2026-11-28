`MetricTile` presents one metric with a label, value, optional delta, and an optional sparkline slot. Use it in dashboards and summary strips where a single number needs context.

## Usage

```svelte
<MetricTile
	label="Revenue"
	value="$48.2k"
	delta={{ value: '12.4%', direction: 'up', tone: 'positive' }}
	{sparkline}
/>
```

The delta carries its own direction and tone, so a rise is not assumed to be positive. Set `loading` for skeleton placeholders or `error` for a readable failure state. Charts remain consumer-owned; the `sparkline` snippet accepts any visualisation.

## Accessibility

The label and value remain text, and loading/error states are announced. Do not put essential information only in the sparkline. Keep trend text explicit rather than relying on an arrow or colour alone.

## Related

Use `Progress` for completion and `Badge` for a status label inside a metric context.
