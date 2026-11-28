`ChatApprovalRequest` wraps `ApprovalBar` in an assistant-message row. Use it when an agent needs a human to approve an outbound effect that is not a single tool call.

## Usage

```svelte
<ChatApprovalRequest
	name="Jolt"
	initials="J"
	title="Publish release notes"
	description="This sends the draft to the public changelog."
	onApprove={approve}
	onReject={reject}
/>
```

The component carries the agent name, avatar, timestamp, effect, status, lock reason, and custom actions. The decision controls stay in the shared action footer, matching `ChatToolCall`.

## Accessibility

The approval title supplies the decision context, and the locked reason is connected to disabled actions. Status is announced and uses visible text as well as colour. Keep the agent identity and timestamp in the same header pattern as `ChatMessage`.

## Related

Use `ApprovalBar` outside chat, `ChatToolCall` for a tool-level decision, and `ChatMessage` for ordinary assistant content.
