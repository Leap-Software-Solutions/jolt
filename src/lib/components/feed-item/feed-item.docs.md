`FeedItem` is a compact activity or result row. Use it for notifications, audit entries, and search results where a title, metadata, leading visual, and trailing content need to scan together.

## Usage

```svelte
<FeedItem title="Deployment completed" meta="Production · 3 minutes ago" onActivate={openRun}>
	{#snippet leading()}
		<Avatar alt="Ada Lovelace" initials="AL" size="sm" />
	{/snippet}
</FeedItem>
```

Use `href` for navigation or `onActivate` for in-page actions. The raw title and meta are text; the trailing snippet holds badges, timestamps, or a separate action. Set `unread` only when the state is meaningful and maintained.

## Accessibility

The whole row is a single activation target when `href` or `onActivate` is present, and trailing controls remain separate. Do not put another interactive control inside the activation target. The unread state is visual; provide a visible label or count when it affects the workflow.

## Related

Use `Timeline` for grouped history with a connector rail and `DescriptionList` for static metadata.
