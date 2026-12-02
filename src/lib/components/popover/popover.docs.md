`Popover` displays non-modal content anchored to a trigger. Use it for small forms, filters, and contextual panels that should stay open while the reader interacts.

## Usage

```svelte
<Popover ariaLabel="Account details">
	{#snippet trigger(props)}
		<Button {...props} variant="outline">Open filters</Button>
	{/snippet}
	<div class="p-4">Popover content</div>
</Popover>
```

`open` is bindable and `onOpenChange` fires when it changes. `side`, `align`, offsets, and `trapFocus` control placement and focus. The content is the default snippet. `class` and `contentClass` both style the popover content because there is no separate root element.

## Accessibility

The trigger exposes its expanded state. Pass `ariaLabel` to name the popover surface; use a short label that describes its content. Keep focus inside when `trapFocus` is enabled, and return focus to the trigger on close. Do not use a popover for a blocking decision; use `Dialog`.

## Related

Use `HoverCard` for non-interactive previews, `Dialog` for modal workflows, and `Sheet` for larger editing surfaces.
