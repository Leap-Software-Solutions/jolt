`Sheet` is a modal panel that slides in from an edge. Use it for editing, detail review, and filters that need more room than a popover but should preserve the page context.

## Usage

```svelte
<Sheet bind:open title="Edit profile" description="Update the details shown to your team.">
	<div>Sheet body</div>
</Sheet>
```

Set `side` to `right`, `left`, `top`, or `bottom`. The `footer` snippet holds actions; the body scrolls independently while the header and footer stay in place. A `trigger` snippet can open the sheet when it is not controlled.

## Accessibility

The sheet requires a `title` for its accessible name and optionally a `description`. Focus moves into the panel, Escape closes it, and focus returns to the trigger. Keep the close and action controls labelled and avoid nesting dialogs.

## Related

Use `Dialog` for a focused modal decision, `Popover` for small contextual content, and `AppShell` for persistent side navigation.
