`AppShell` composes a sidebar, optional header, and scrollable content area into a full application frame. Use it at the top level of an app, not inside a card or dialog.

## Usage

```svelte
<AppShell>
	{#snippet sidebar()}
		<Sidebar {groups} />
	{/snippet}
	{#snippet header()}
		<div class="flex h-14 items-center px-6">Workspace</div>
	{/snippet}
	<main class="p-6">Page content</main>
</AppShell>
```

The shell owns the viewport height and overflow boundaries. `sidebar`, `header`, and default content are snippets; `sidebarClass`, `headerClass`, and `contentClass` tune the regions without rebuilding the frame.

## Accessibility

Use landmark elements inside the snippets where appropriate: the sidebar usually contains navigation, the header may contain a banner, and the content should sit in a main region. Keep the shell out of nested scroll containers.

## Related

Use `Sidebar` for navigation content and `PageHeader` for the title and actions inside the content region.
