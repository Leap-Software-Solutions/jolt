`ChatSuggestions` presents starter prompts or follow-up suggestions. Use it in an empty chat or beneath an answer to help the reader continue.

## Usage

```svelte
<ChatSuggestions {suggestions} title="Try asking" onSelect={sendPrompt} />
```

Suggestions are typed entries with labels and optional values. Selecting one calls `onSelect` with the suggestion. The component does not send automatically; the consumer decides whether to populate the composer or submit immediately.

## Accessibility

The suggestions are buttons with visible labels. Keep the set small and use the same wording a reader would type. Do not rely on suggestions as the only way to discover the chat's capabilities.

## Related

Use `EmptyState` for a non-chat empty region and `ChatComposer` for free-form input.
