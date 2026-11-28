`Lightbox` is a full-screen viewer for images, Markdown, plain text, source files, and unsupported files. Use it for attachments and media galleries that need more room than a chip or thumbnail.

## Usage

```svelte
<Lightbox {items} ariaLabel="Attachment previews">
	{#snippet trigger(props)}
		<Button {...props} variant="outline">Open preview</Button>
	{/snippet}
</Lightbox>
```

Items are a typed union of image, text, code, and file kinds. Navigation, counter, captions, close-on-overlay, and focus restoration are built in. Markdown offers Preview and Code tabs; source files render through `CodeBlock`; unsupported files show a download fallback.

## Accessibility

The dialog has an accessible label and the media content keeps its alt text or title. Keyboard navigation moves between items and Escape closes the viewer. Provide download URLs only when the file is actually available.

## Related

Use `AttachmentList` for the chips that open the lightbox, `CodeBlock` for inline source, and `Dialog` for a focused non-media workflow.
