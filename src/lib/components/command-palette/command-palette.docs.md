`CommandPalette` is a searchable command overlay. Use it for keyboard-first navigation and actions across an application.

## Usage

```svelte
<CommandPalette {groups} bind:open title="Command palette">
	{#snippet trigger(props)}
		<Button {...props} variant="outline">Open commands</Button>
	{/snippet}
</CommandPalette>
```

Groups contain typed items with labels, icons, shortcuts, and values. The `trigger` snippet is optional when the palette is controlled through `open`. Search filters the visible commands; Enter runs the highlighted item.

## Accessibility

The dialog has a title and the search input receives focus when opened. Commands are keyboard-navigable, and shortcuts are supplemental. Keep command labels action-oriented and close the palette after an action unless it intentionally stays open.

## Related

Use `DropdownMenu` for a contextual action list and `NavigationMenu` for persistent navigation.
