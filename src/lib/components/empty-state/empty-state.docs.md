`EmptyState` handles no-data and zero-result regions. Use it when a table, list, or page has no content and the reader needs an explanation or next step.

## Usage

```svelte
<EmptyState
	title="No engineers yet"
	description="Invite someone to start assigning work."
	icon={UsersIcon}
>
	{#snippet action()}
		<Button variant="outline">Invite engineer</Button>
	{/snippet}
</EmptyState>
```

The icon is optional and decorative. Keep the title short, use the description to explain why the region is empty, and put the next action in the `action` snippet. A zero-result filter state should offer a way to clear the filter.

## Accessibility

The title provides the region's main text; the action is a real button or link. Do not use an empty state as a loading indicator. If the empty state appears after an action, make sure the change is announced by the surrounding surface.

## Related

Use `Skeleton` for loading, `Alert` for an error, and `Table` or `DataTable` for the populated state.
