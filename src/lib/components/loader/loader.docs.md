`Loader` is the three-dot loading indicator used inside buttons, chat surfaces, and compact panels. It communicates ongoing activity without taking over the layout.

## Usage

```svelte
<Loader label="Loading messages" />
```

Use `size="sm"` inside buttons and dense rows, `default` for most panels, and `lg` for standalone loading states. Set `decorative` when a nearby status message already announces the loading state.

## Accessibility

The default loader has `role="status"` and a visible-to-screen-readers `label`. Set `decorative` only when the same information is announced elsewhere.

## Related

Use `Spinner` for a circular inline indicator and `Skeleton` when the loading state should preserve the eventual content shape.
