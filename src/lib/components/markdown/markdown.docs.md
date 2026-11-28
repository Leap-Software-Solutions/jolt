`Markdown` renders sanitised GitHub-flavoured Markdown, including tables, links, images, and fenced code. Use it for release notes, documentation, and assistant responses that arrive as Markdown.

## Usage

```svelte
<Markdown content={releaseNotes} />
```

Fenced code is highlighted with highlight.js. Raw HTML and scripts are removed. `ChatMarkdown` is the chat-labelled wrapper around the same renderer; use it when the surrounding chat surface supplies the appropriate typography and colours.

## Accessibility

Headings preserve document structure, links remain real links, and images keep their alt text. Do not pass untrusted HTML and expect it to be rendered; the component intentionally sanitises it. Keep generated Markdown within a sensible content width.

## Related

Use `CodeBlock` for standalone code, `ChatMessage` for chat content, and `Markdown` for general rich text.
