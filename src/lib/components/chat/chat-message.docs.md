`ChatMessage` renders one role-aware message row with an avatar, name, timestamp, status, body content, and optional actions. Use it when composing a custom chat surface.

## Usage

```svelte
<ChatMessage role="assistant" name="Jolt" initials="J" timestamp={message.createdAt}>
	<ChatMarkdown content={message.content} />

	{#snippet actions()}
		<ChatActions content={message.content} />
	{/snippet}
</ChatMessage>
```

Put body content in the default snippet; use `ChatMarkdown` when that content is Markdown. User messages inherit the bubble colour, including inline code and fenced blocks. `status="streaming"` adds the streaming indicator. The `actions` snippet takes no arguments, so close over the current message when rendering custom controls.

## Accessibility

The role and name identify the speaker, and the timestamp renders through `TimeAgo` so the absolute value remains available. Keep action labels specific to the message. Markdown headings and links remain semantic.

## Related

Use `Chat` for the full surface and `ChatActions` for the standard copy, regenerate, and feedback controls.
