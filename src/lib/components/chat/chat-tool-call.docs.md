`ChatToolCall` shows a collapsible tool invocation with a status and an optional approval decision. Use it when an agent calls an external tool and the reader should see what happened.

## Usage

```svelte
<ChatToolCall name="Search" status="running" summary="Searching the knowledge base" />
```

Statuses cover success, running, failure, awaiting approval, and denied. In the awaiting-approval state, the component renders a split Allow control and a separate Deny action. `allowOptions` adds always-allow or custom scopes; `approvalMenu` adds menu entries. The `children` snippet holds the tool detail.

## Accessibility

The tool name, status, and summary are visible text, and the disclosure exposes its expanded state. Approval controls have explicit labels and the deny action remains separate. Keep the summary short enough to scan in a transcript.

## Related

Use `ChatApprovalRequest` for an approval that is not tied to a single tool and `ChatReasoning` for internal planning.
