`ApprovalBar` is the decision surface for an outbound action. Use it when someone must approve or reject an effect before it happens.

## Usage

```svelte
<ApprovalBar
	effect={{ label: 'External write', tone: 'warning' }}
	title="Publish release notes"
	description="This sends the draft to the public changelog."
	onApprove={approve}
	onReject={reject}
/>
```

The optional `effect` badge names the consequence. `children` adds detail below the description, and the `actions` snippet adds custom controls such as edit or overflow actions alongside Reject and Approve. Set `status` to `approved` or `rejected` to replace the actions with the resolved state. Use `locked` and `lockReason` when an automated run may never take the action.

## Accessibility

The decision controls use explicit labels, and the locked reason is connected to disabled actions. Status is announced and is not conveyed by colour alone. Keep the title specific to the effect and avoid hiding the consequence in an overflow menu.

## Related

Use `ChatApprovalRequest` when the decision belongs in a chat transcript, `ConfirmDialog` for destructive confirmation, and `Alert` for non-blocking information.
