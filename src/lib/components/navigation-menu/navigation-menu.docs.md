`NavigationMenu` renders a horizontal set of top-level sections with optional panels. Use it for primary site or product navigation where one section opens a richer menu.

## Usage

```svelte
<NavigationMenu {items} bind:value />
```

Items either provide `href` for a direct link or a `content` snippet for a panel. `value` controls the open panel. Use `trigger` to customise panel triggers, and `itemClass` or `linkClass` to style items and direct links. The shared viewport keeps panels aligned to the navigation.

## Accessibility

The trigger exposes its expanded state and the panel is connected to it. Direct links remain links. Keyboard navigation supports opening, moving through, and closing panels. Keep panels scannable and avoid nesting a second navigation system inside them.

## Related

Use `Tabs` for alternate views of the same content and `Sidebar` for persistent application navigation.
