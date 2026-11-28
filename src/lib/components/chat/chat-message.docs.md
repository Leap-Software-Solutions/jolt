`ChatMessage` renders one role-aware message row with an avatar, name, timestamp, Markdown content, status, and optional actions. Use it when composing a custom chat surface.

## Usage

```svelte
<ChatMessage
	role="assistant"
	name="Jolt"
	initials="J"
	timestamp={message.createdAt}
	content={message.content}
	actions={messageActions}
/>
```

User messages inherit the bubble colour, including inline code and fenced blocks. Assistant messages render through the chat Markdown wrapper. `status="streaming"` adds the streaming indicator, and the `actions` snippet receives the message data for custom controls.

## Accessibility

The role and name identify the speaker, and the timestamp renders through `TimeAgo` so the absolute value remains available. Keep action labels specific to the message. Markdown headings and links remain semantic.

## Related

Use `Chat` for the full surface and `ChatActions` for the standard copy, regenerate, and feedback controls.
