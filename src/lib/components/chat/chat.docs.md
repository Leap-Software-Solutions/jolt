`Chat` is the batteries-included conversation surface: typed messages, Markdown rendering, copy and feedback actions, and a streaming-aware composer. Use it when a consumer wants a complete chat experience with minimal wiring.

## Usage

```svelte
<script lang="ts">
	let value = $state('');
	let messages = $state([
		{ id: '1', role: 'user', content: 'Summarise the release.' },
		{ id: '2', role: 'assistant', content: 'The release is ready.' },
	]);
</script>

<Chat {messages} bind:value onSend={(text) => addUserMessage(text)} />
```

The consumer owns the message list and the send lifecycle. `loading` shows the assistant loader, `onStop` exposes stop-generation, and `empty` replaces the empty transcript. Use `message` and `toolbar` snippets to customise individual rows and composer controls.

## Accessibility

The transcript is a labelled conversation log, and the composer keeps a real textarea and send button. Status indicators retain visible labels. Keep the transcript scrollable rather than auto-scrolling while the reader is reading older messages.

## Related

For custom surfaces, compose `ChatViewport`, `ChatMessage`, `ChatComposer`, and the other primitives directly. Use `ChatApprovalRequest` when an agent needs a human decision.
