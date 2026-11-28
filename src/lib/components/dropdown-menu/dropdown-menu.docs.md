`DropdownMenu` opens a typed action menu from a trigger. Use it for contextual actions, overflow menus, and compact preference controls.

## Usage

```svelte
<DropdownMenu {items}>
	{#snippet trigger(props)}
		<Button {...props} variant="outline">Actions</Button>
	{/snippet}
</DropdownMenu>
```

Items use a discriminated union over actions, separators, groups, submenus, checkboxes, and radio groups. Actions can carry icons, shortcuts, disabled state, and a destructive variant. `side`, `align`, and `sideOffset` tune placement.

## Accessibility

The trigger exposes its expanded state, and the menu supports standard keyboard navigation. Checkbox and radio items expose their checked state. Provide a specific trigger label when the icon alone does not identify the menu.

## Related

Use `ContextMenu` for right-click menus, `Menubar` for persistent menu bars, and `SplitButton` when the primary action should remain separate from the menu.
