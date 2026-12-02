`Collapsible` reveals or hides one region of content. Use it for a single advanced option, a secondary detail panel, or a disclosure that does not need accordion semantics.

## Usage

```svelte
<Collapsible label="Advanced settings" bind:open>
	<p>Additional configuration.</p>
</Collapsible>
```

Use the `trigger` snippet for a custom trigger and the default `children` snippet for custom body markup. `open` is bindable and `onOpenChange` fires after the state changes. Set `disabled` to keep the trigger visible but inert.

## Accessibility

The trigger is a button with an expanded state and an association to the content. Keep the label stable between states; use “Show details” / “Hide details” only when the label itself needs to change.

## Related

Use `Accordion` for a coordinated list of disclosures and `Popover` when the content should float rather than expand in flow.
