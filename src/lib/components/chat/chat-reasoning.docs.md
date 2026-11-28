`ChatReasoning` is a collapsible block for an assistant's intermediate reasoning or plan. Use it when the process is useful to inspect but should not dominate the answer.

## Usage

```svelte
<ChatReasoning label="Reasoning" duration="12s" bind:open>
	<p>The assistant's working notes.</p>
</ChatReasoning>
```

The block is closed by default in the common case. The `duration` prop provides a compact summary, and `open` is bindable. Keep the content secondary to the final response.

## Accessibility

The trigger exposes its expanded state and the content is associated with it. Use a clear label such as “Reasoning” or “Plan”; do not imply that hidden reasoning is required to use the answer. Preserve text selection inside the content.

## Related

Use `ChatToolCall` for external tool activity and `ChatMessage` for the final answer.
