`CommentThread` renders a flat review discussion with Markdown comments, author chips, and relative timestamps. Use it for review notes attached to a record or change.

## Usage

```svelte
<CommentThread
	{comments}
	onQuote={(comment) => quoteReply(comment)}
	onSubmit={(draft) => addReply(draft)}
/>
```

`resolved` is bindable and switches the header and composer visibility. Pass `onQuote` to expose quote-reply actions and `onSubmit` to show the inline composer. `highlightedCommentId` highlights a deep-linked comment; each comment has a stable anchor.

## Accessibility

The thread has an accessible label, comments preserve their author and timestamp semantics, and the resolve toggle exposes its state. Quote and reply controls are labelled. Keep the thread flat; use linking or a separate detail surface for deeper discussion.

## Related

Use `Timeline` for an event history, `Card` for a standalone discussion summary, and `ApprovalBar` for a decision that blocks the workflow.
