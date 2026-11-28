`TimeAgo` renders a passive relative timestamp as a native `<time>` element. Use it for recent activity, comments, and rows where the exact timestamp is secondary.

## Usage

```svelte
<TimeAgo date={job.updatedAt} />
```

The accepted input is a `Date`, ISO string, or timestamp. The visible label refreshes on a minute interval. The absolute timestamp remains available through the native tooltip, `datetime` attribute, and accessible name; invalid dates render as `Invalid date`.

## Accessibility

The time is not a focus target. Screen readers get the absolute timestamp rather than only the relative phrase. Do not rely on relative time alone for audit-critical records; keep the exact value available in context.

## Related

Use `formatRelativeTime` for text outside a time element, `Timeline` for activity history, and `DescriptionList` for exact metadata.
