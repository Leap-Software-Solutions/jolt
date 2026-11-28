`Alert` presents a short, contextual message. Use it for validation summaries, release notices, and inline warnings that belong in the page flow rather than in an overlay.

## Usage

```svelte
<Alert
	title="Could not save"
	description="Check your connection and try again."
	variant="destructive"
/>
```

The `default`, `brand`, and `destructive` variants set the visual tone. Add an `icon` for faster scanning, and use the body content for a short list or recovery action. Keep copy specific and actionable.

## Accessibility

The alert exposes `role="alert"` so assistive technology announces it when it appears. Mount it only when the message is new or important; use ordinary text for persistent explanatory copy. Icons are decorative and should not replace the title.

## Related

Use `Toast` for transient notifications, `EmptyState` for a whole-region no-data state, and `ConfirmDialog` for decisions that block the workflow.
