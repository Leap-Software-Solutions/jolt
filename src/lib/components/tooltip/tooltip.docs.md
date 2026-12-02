`Tooltip` shows a short text label for a trigger on hover or focus. Use it to clarify an icon, a truncated label, or an unfamiliar control.

## Usage

```svelte
<Tooltip text="Copy message">
	{#snippet trigger(props)}
		<Button {...props} size="icon" aria-label="Copy message">
			<ClipboardIcon />
		</Button>
	{/snippet}
</Tooltip>
```

The `trigger` snippet receives the attributes that make the trigger accessible. Use `content` for rich content only when plain text is not enough. `side`, `align`, `sideOffset`, and `delay` tune placement and timing. `class` and `contentClass` both style the tooltip content because there is no separate root element.

## Accessibility

The tooltip supplements an already accessible name; it is not the only label. Do not put interactive content or essential instructions in a tooltip, because touch and keyboard readers may not discover it. Use `content` sparingly.

## Related

Use `HoverCard` for richer previews and `Popover` for interactive content that should remain open.
