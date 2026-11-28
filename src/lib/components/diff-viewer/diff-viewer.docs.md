`DiffViewer` renders a Git patch in unified or split layouts. Use it for review surfaces, change summaries, and generated patches.

## Usage

```svelte
<DiffViewer {patch} view="split" />
```

File headers show status and line totals; files and hunks collapse independently. Renames, copies, binary files, mode changes, CRLF, and missing final newlines are handled. `showWhitespace` reveals spaces and tabs as muted markers, and `language` overrides path-based highlighting. Export `parsePatch` for custom renderers.

## Accessibility

The patch is readable as text, with line numbers and file status exposed alongside the content. Whitespace markers are supplementary, not the only way to understand a change. Keep long patches collapsible and avoid auto-scrolling the reader.

## Related

Use `CodeBlock` for standalone snippets, `Markdown` for prose, and `DataTable` for structured comparisons.
