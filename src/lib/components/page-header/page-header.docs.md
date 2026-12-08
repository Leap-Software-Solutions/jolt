`PageHeader` renders a page title, optional description, breadcrumb, and actions. Use it at the top of a page or major content region to establish hierarchy and next steps.

## Usage

```svelte
<PageHeader title="Design system" description="Shared foundations for every application.">
	{#snippet breadcrumb()}
		<Breadcrumb {items} />
	{/snippet}
	{#snippet actions()}
		<Button variant="outline">Edit</Button>
		<Button>New project</Button>
	{/snippet}
</PageHeader>
```

The breadcrumb and actions snippets are optional. Actions wrap responsively on narrow screens. Keep the title as the page's primary heading and use the description for one sentence of context.

Replace the title content with `titleSnippet` when the title needs an icon, badge, or other composition. For an editable title, set `editableTitle` and bind the title with `bind:title`; `onTitleChange` receives the committed value. `titleSnippet` takes precedence when both are provided.

## Accessibility

Render the title as the page heading through the surrounding document structure; the component does not invent a heading level. The breadcrumb has its own navigation landmark, and actions remain real buttons or links.

## Related

Use `AppShell` for the outer frame, `Breadcrumb` for hierarchy, and `Card` for content sections below the header.
