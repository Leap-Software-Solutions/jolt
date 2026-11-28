`CodeBlock` renders standalone syntax-highlighted code with copying. Use it for examples, configuration, and source excerpts that are not part of a Markdown document.

## Usage

```svelte
<CodeBlock code={snippet} language="typescript" showLineNumbers />
```

Set `highlightLines` for focused ranges and `wrap` for long lines. Copying uses the shared `CopyButton` behaviour; set `copyable={false}` when the code should be read-only without an action. `label` names the block for assistive technology.

## Accessibility

The code remains selectable text; the copy action has a visible result and an announcement. Use a meaningful `label` and avoid horizontal scrolling when the code can wrap cleanly.

## Related

Use `Markdown` when code is embedded in prose, `DiffViewer` for patches, and `Lightbox` for source-file previews.
