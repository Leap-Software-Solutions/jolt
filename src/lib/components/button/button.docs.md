Buttons trigger an action or submit a form. Use the default or brand treatment for the primary action in a region, `outline` or `secondary` for supporting actions, and `ghost` for low-emphasis controls. Use `link` when the control should read as inline navigation rather than a button.

## Usage

```svelte
<script lang="ts">
	import { Button } from '@leap-online/jolt';
</script>

<Button>Save changes</Button>
```

Pass `href` to render an anchor with link semantics. The `disabled` state applies to both buttons and links; disabled links are removed from the tab order.

## Accessibility

Give icon-only buttons an accessible name with `aria-label`. Button content should describe the action, not the destination: prefer “Save changes” over “Submit”. Do not put interactive controls inside a button.

## Related

Use `CopyButton` when the action is copying a value, `SplitButton` when a primary action has a menu of related actions, and `Toggle` when the control represents a pressed state rather than a one-off action.
