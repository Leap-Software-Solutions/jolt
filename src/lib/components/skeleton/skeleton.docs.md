`Skeleton` is a neutral placeholder for content that is still loading. Match its size and radius to the element it replaces so the layout does not jump when the data arrives.

## Usage

```svelte
<div class="grid gap-2">
	<Skeleton class="h-4 w-32" />
	<Skeleton class="h-3 w-full" />
</div>
```

The component is intentionally unopinionated: pass size, shape, and spacing through `class` or wrap it in the final layout. Compose avatar, text, card, and list skeletons in stories rather than adding presets.

## Accessibility

Skeletons are decorative. Keep the loading state announced by a nearby `role="status"` message or the component that owns the data, and avoid placing interactive controls inside placeholders.

## Related

Use `Loader` or `Spinner` for compact activity and `Progress` when completion is measurable.
