`CopyButton` copies a supplied string through the async clipboard API and announces the result to assistive technology. Use it for values that readers need to move out of the interface, such as identifiers, URLs, or commands.

## Usage

```svelte
<CopyButton value="https://api.example.com/v1" />
```

The default appearance is icon-only, so provide a meaningful `label` when the surrounding context does not identify the value. Use `copyLabel`, `copiedLabel`, `loadingLabel`, `errorLabel`, and `unavailableLabel` to localise or clarify the states.

For values that must be fetched first, pass `getValue` instead of `value`. It runs on each copy request, and the button shows a loading state until the value resolves. A rejected request uses the same error state and `onError` callback as a clipboard failure.

## Accessibility

The button exposes its current state through a live announcement and a tooltip. Keep `label` specific; avoid a generic “Copy” when several copy actions appear together.

## Related

Use `CodeBlock` when the value is code and needs presentation alongside copying. `ChatActions` uses the same clipboard helper for message content.
