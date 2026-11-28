`ScrollArea` provides a styled, cross-browser scroll container. Use it when content needs a bounded viewport inside a card, panel, or sidebar.

## Usage

```svelte
<ScrollArea class="h-72">
	<div class="p-4">Scrollable content</div>
</ScrollArea>
```

Set `orientation` to `vertical`, `horizontal`, or `both`. `type="always"` keeps the scrollbar visible; the default reveals it while scrolling. Use `viewportClass`, `scrollbarClass`, and `thumbClass` for internal styling.

## Accessibility

The viewport remains keyboard-scrollable and does not trap focus. Give the surrounding region a heading or label when its scroll position matters. Avoid nested scroll areas that compete for the same gesture.

## Related

Use the browser's native overflow utilities for simple containers and `Sidebar` when the scroll area is part of application navigation.
