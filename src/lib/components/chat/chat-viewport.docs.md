`ChatViewport` is the scrollable transcript frame for a custom chat surface. It handles scroll-to-bottom behaviour and the keyboard-focusable conversation log.

## Usage

```svelte
<ChatViewport ariaLabel="Conversation">
	<ChatMessage role="assistant" name="Jolt">The change is ready to review.</ChatMessage>
</ChatViewport>
```

By default the viewport follows new messages when the reader is already near the bottom. `autoScroll` disables or enables that behaviour, and `stickToBottomThreshold` controls how close counts as “at the bottom”. A “scroll to latest” control appears when the reader is away from the bottom.

## Accessibility

The log is labelled and focusable so keyboard readers can scroll it. Do not auto-scroll while the reader is reviewing older messages. Keep the transcript in document order and avoid using the viewport as a general-purpose scroll area.

## Related

Use `Chat` for the complete surface and `ScrollArea` for non-chat scroll containers.
