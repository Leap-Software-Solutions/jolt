`HoverCard` shows a small preview when the reader hovers or focuses a trigger. Use it for identity previews, link summaries, and supplemental detail that should not navigate away.

## Usage

```svelte
<HoverCard>
	{#snippet trigger(props)}
		<a {...props} href="#ada">Ada Lovelace</a>
	{/snippet}
	<div>Profile preview</div>
</HoverCard>
```

The card stays open while the pointer moves into it. Use `openDelay` and `closeDelay` to tune the interaction, and `side`/`align` to place it. The content should be short and non-essential; do not hide required actions only in a hover card.

## Accessibility

The trigger must be focusable, and the card opens on focus as well as hover. Content remains available while focused. Keep the trigger's accessible name meaningful without the card.

## Related

Use `Tooltip` for a short label and `Popover` for interactive content that should persist until dismissed.
