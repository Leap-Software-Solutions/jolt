`ChatAttachments` is the chat-labelled wrapper around `AttachmentList`. Use it for files attached to a message or shown in a composer toolbar.

## Usage

```svelte
<ChatAttachments {attachments} removable onRemove={removeAttachment} />
```

Set `content` on Markdown, text, or source attachments so they can preview. `href` is used for download links. Set `preview={false}` for static chips. The underlying list shares the lightbox and remove behaviour with `AttachmentList`.

## Accessibility

Each chip opens the shared preview and remove controls are labelled separately. Keep filenames meaningful and avoid relying on the file icon to communicate the type.

## Related

Use `AttachmentList` outside chat, `FileUpload` for selecting local files, and `Lightbox` for a standalone preview.
