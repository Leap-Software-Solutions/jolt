`ContextMenu` opens a menu from a right-click or context-menu gesture. Use it for actions on a specific object where a persistent trigger would add clutter.

## Usage

```svelte
<ContextMenu {items}>
	{#snippet trigger(props)}
		<div {...props}>Right-click this row</div>
	{/snippet}
</ContextMenu>
```

Items use the shared menu entry union: actions, separators, groups, submenus, checkboxes, and radio groups. Destructive actions should use the destructive variant and a separator. The menu positions itself around the pointer.

## Accessibility

The trigger must be reachable by keyboard, and the same actions should be available through an explicit menu button when the context is not obvious. The menu follows the standard keyboard pattern, and items expose disabled and checked states.

## Related

Use `DropdownMenu` when there is a visible trigger and `Menubar` for persistent application menus.
