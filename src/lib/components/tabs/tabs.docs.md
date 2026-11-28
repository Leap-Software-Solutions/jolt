`Tabs` switches between related views in the same context. Use it when the reader should compare or alternate between panels without leaving the page.

## Usage

```svelte
<Tabs {items} bind:value>
	{#snippet content(item)}
		<p>{item.label} panel</p>
	{/snippet}
</Tabs>
```

Items are `{ value, label, icon?, disabled? }`. `orientation` controls the tab list direction, and `activationMode` decides whether arrow navigation activates immediately or requires Enter/Space. Use `trigger` and `content` snippets for custom rendering.

## Accessibility

Tabs follow the WAI-ARIA tabs pattern: the active tab is selected and controls its panel. Keep the label short, and do not use tabs for sequential steps or unrelated navigation. Use `ariaLabel` when the tab list has no visible heading.

## Related

Use `ToggleGroup` for formatting states, `NavigationMenu` for top-level navigation, and `Accordion` when sections should stack rather than switch.
