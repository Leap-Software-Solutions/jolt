`ChatComposer` is the message input and send/stop control. Use it when building a custom chat surface or when the full `Chat` shell is too much.

## Usage

```svelte
<ChatComposer bind:value onSend={sendMessage} onStop={stopGeneration} loading={isStreaming} />
```

The textarea grows with the draft up to `maxHeight`. Enter sends; Shift+Enter inserts a newline. Use the `toolbar` snippet for model, effort, and attachment controls, and `onFiles` for dropped files. `inputLabel` and `sendLabel`/`stopLabel` localise the controls.

## Accessibility

The textarea has an accessible label and the send/stop controls are labelled. Loading switches the action to stop without removing the draft. Keep the composer focusable when disabled only if the surrounding state explains why.

## Related

Use `Chat` for the complete surface and `ChatAttachments` for the file chips in a toolbar.
