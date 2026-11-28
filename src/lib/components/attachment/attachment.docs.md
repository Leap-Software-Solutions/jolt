`Attachment` renders a single file chip, while `AttachmentList` composes chips with shared preview navigation. Use them for files supplied by data in messages, records, or upload results.

## Usage

```svelte
<AttachmentList {attachments} />
```

Each item carries a name, optional size and type, and either a preview or download URL. Images, Markdown, plain text, and source files open in the shared `Lightbox`; unsupported files show a download fallback. Set `preview={false}` for static chips, and use `removable` with `onRemove` when the list is editable.

## Accessibility

The whole chip opens the preview and the title remains plain text. Remove controls are separate, labelled buttons. Keep filenames meaningful; they are the primary label in compact layouts.

## Related

Use `FileUpload` for selecting local files, `ChatAttachments` for chat messages, and `Lightbox` for a custom preview surface.
