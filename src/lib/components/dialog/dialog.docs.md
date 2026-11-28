`Dialog` is a modal surface for a focused decision or short workflow. Use it when the reader must respond before returning to the page.

## Usage

```svelte
<Dialog bind:open title="Delete asset" description="This action cannot be undone.">
	<p>Dialog body content.</p>
</Dialog>
```

A `trigger` snippet adds an opening control; otherwise control `open` directly. `footer` holds the actions. The dialog manages focus, escape, overlay clicks, and focus restoration. For destructive decisions, prefer `ConfirmDialog`.

## Accessibility

Every dialog requires a `title`, which supplies the accessible name; `description` is connected as the description. The close control and action buttons need clear labels. Do not nest another modal dialog inside the content.

## Related

Use `Sheet` for a side panel that may remain open while editing, `ConfirmDialog` for destructive confirmation, and `Popover` for non-modal content.
