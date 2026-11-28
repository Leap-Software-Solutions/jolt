`ChatActions` renders the copy, regenerate, and feedback controls for an assistant message. Use it when composing a custom message row rather than using the full `Chat` surface.

## Usage

```svelte
<ChatActions content={message.content} onRegenerate={regenerate} onFeedback={saveFeedback} />
```

Copy, regenerate, and feedback are independently optional. The component reports copy success and failure through labels and announcements. `feedback` is bindable when the consumer persists the selected reaction.

## Accessibility

Every control has an accessible label and a tooltip. Feedback controls expose their pressed state. Keep the labels specific to the message context when several action rows appear together.

## Related

Use `ChatMessage` to render the surrounding row and `ChatToolCall` for tool activity rather than message-level actions.
