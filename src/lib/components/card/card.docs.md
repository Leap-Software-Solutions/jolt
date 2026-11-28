`Card` is a bordered content container with optional title, description, header, footer, and body snippets. Use it to group related information without creating a new page section.

## Usage

```svelte
<Card title="Design system" description="Shared foundations for every application.">
	<p>Card body content.</p>
</Card>
```

Use `header` when the default title block is not enough, `footer` for actions or metadata, and the `class` props to tune internal spacing. The card owns the surface, not the application state.

## Accessibility

A card is a visual grouping, not an interactive control. If the whole card activates, provide a real link or button and keep the accessible name explicit. Use headings inside custom headers when the card is a distinct content region.

## Related

Use `MetricTile` for a single measurement and `PageHeader` for the page-level title and actions.
