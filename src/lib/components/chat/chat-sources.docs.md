`ChatSources` lists the citations behind an assistant response. Use it when an answer references external documents, pages, or records.

## Usage

```svelte
<ChatSources {sources} title="Sources" />
```

Each source has a `label`, an optional `href`, and an optional `description` used as its native tooltip. The component renders a labelled list with safe links. Keep source titles recognizable and avoid presenting a citation without a destination when the reader needs to verify it.

## Accessibility

The source list has a heading and each link is a real link with a descriptive title. Do not use a source card as a substitute for quoting the relevant evidence in the answer. Long source lists should remain scannable.

## Related

Use `ChatMarkdown` for inline citations and `Timeline` when the order of sources over time matters.
