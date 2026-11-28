`Sidebar` renders grouped navigation with optional header and footer snippets. Use it for application chrome, not for arbitrary page content.

## Usage

```svelte
<Sidebar {groups} bind:collapsed ariaLabel="Workspace navigation" />
```

Groups contain typed items with labels, links, icons, badges, and active state. `collapsed` is bindable; header and footer snippets receive `{ collapsed }` so they can simplify their own layout. The sidebar handles active items and keyboard focus through native links.

## Accessibility

Give the navigation a label through `ariaLabel` and keep link labels visible or otherwise accessible when collapsed. Do not remove the only accessible name when the visual label is hidden. Badges should supplement the link label, not replace it.

## Related

Use `AppShell` to place the sidebar in the application frame and `Breadcrumb` for location within the content area.
