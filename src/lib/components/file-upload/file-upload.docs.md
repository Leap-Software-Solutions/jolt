`FileUpload` provides drag-and-drop and click-to-browse file selection with size validation and removable attachment chips. Use it for attachments that are not specific to chat.

## Usage

```svelte
<FileUpload
	bind:files
	multiple
	label="Upload assets"
	description="Images, documents, and archives."
/>
```

Set `accept` and `maxSize` to constrain selection. `preview` controls whether image, Markdown, text, and source files open in the shared lightbox; disable it for static chips. File contents remain consumer-owned.

## Accessibility

The dropzone is keyboard-operable and its label identifies the action. Keep `description` short and use the visible file list to communicate what was selected. Do not rely on drag-and-drop alone.

## Related

Use `Attachment` and `AttachmentList` for files supplied by data, `ChatAttachments` for chat surfaces, and `Lightbox` when the preview should be opened independently.
