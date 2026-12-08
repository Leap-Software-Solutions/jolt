`InlineEdit` edits a single string in place. Use it when the value is already visible and the edit should stay anchored to its context.

## Usage

```svelte
<InlineEdit
	bind:value
	placeholder="Add a card"
	ariaLabel="Card text"
	multiline
	onValueChange={saveCard}
/>
```

Single-line mode saves on Enter; multiline mode inserts newlines and saves on Cmd/Ctrl+Enter. Escape cancels, and `editing` is bindable for external triggers. `placeholder` and `ariaLabel` are required. Use `displayClass` and `inputClass` when the editor needs to match larger surrounding typography.

## Accessibility

The display is a button with a clear accessible name. The editor keeps the same text shell so switching modes does not shift the text. Announce saved changes through the surrounding form or a toast when the update is not visible.

## Related

Use `TextField` or `TextareaField` when the edit belongs in a form, and `DescriptionList` for read-only metadata with copy controls.
