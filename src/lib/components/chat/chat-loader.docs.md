`ChatLoader` shows the small three-dot loader with a visible assistant label. Use it inside a chat transcript while a response is being generated.

## Usage

```svelte
<ChatLoader label="Jolt is thinking" />
```

The default label is “Thinking”. Set `label` to match the assistant or workflow. The loader is compact enough to sit inside a message row and uses the shared `Loader` animation.

## Accessibility

The loader has a status role and a visible label. Keep the label in the same language and voice as the rest of the conversation. Do not announce every animation frame; the status text is sufficient.

## Related

Use `Loader` for general loading and `ChatMessage` with `status="streaming"` for an in-progress response.
