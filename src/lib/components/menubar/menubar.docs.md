`Menubar` is a horizontal application menu with nested menus and rich entries. Use it when the interface needs a persistent menu bar, such as an editor or workspace shell.

## Usage

```svelte
<Menubar {menus} bind:value />
```

Menus contain the shared menu entry union: actions, separators, groups, submenus, checkboxes, and radio groups. `value` controls the open menu, and `side`, `align`, and `sideOffset` tune the popup placement. Use `triggerClass`, `contentClass`, `itemClass`, and `subContentClass` for customisation.

## Accessibility

The menubar follows the application menu keyboard pattern: arrow keys move between menus, and the trigger exposes its expanded state. Checkbox and radio entries expose their state. Keep labels short and use shortcuts as supplements, not substitutes.

## Related

Use `NavigationMenu` for site sections with panels and `DropdownMenu` for a single contextual menu.
