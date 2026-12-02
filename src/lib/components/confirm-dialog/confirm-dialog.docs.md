`ConfirmDialog` is a modal confirmation for a destructive or irreversible action. Use it when proceeding should require an explicit choice and the consequence needs to be visible.

## Usage

```svelte
<ConfirmDialog
	bind:open
	title="Delete asset"
	description="This action cannot be undone."
	confirmLabel="Delete asset"
	variant="destructive"
	onConfirm={deleteAsset}
/>
```

Use `trigger` for an opening button. The dialog closes after confirmation; `onConfirm` runs when the reader commits. `cancelLabel` adapts the cancel wording. The default variant suits ordinary confirmations; set `variant="destructive"` for irreversible decisions.

## Accessibility

The dialog requires a title and uses it as the accessible name; the description is connected. The cancel and confirm actions are distinct, and focus is managed by the underlying alert dialog. Do not use a confirmation dialog for routine saves.

## Related

Use `Dialog` for a general modal workflow and `ApprovalBar` when the decision is part of a review surface rather than a page-level confirmation.
