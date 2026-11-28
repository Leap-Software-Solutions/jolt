`Timeline` renders grouped activity history as a semantic list. Use it for audit trails, releases, and event logs where order and grouping matter.

## Usage

```svelte
<Timeline {groups} ariaLabel="Recent activity" />
```

Events carry a title, optional description, timestamp, actor avatar, marker tone, and optional `href` or `onActivate`. Group labels are optional, and each group remains a separate list so the connector rail does not bridge unrelated periods. Use the `marker` snippet to replace the default actor avatar or tone marker with a custom icon.

## Accessibility

Rows are passive unless an event has `href` or `onActivate`. Prefer whole-row links when every event has a detail destination, or a callback when every event opens the same panel. If only occasional events are actionable, keep the timeline passive and place the action next to the relevant event.

## Related

Use `FeedItem` for a compact activity row and `Stepper` for ordered process progress rather than history.
