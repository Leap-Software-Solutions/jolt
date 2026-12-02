`AvatarGroup` displays a row of overlapping avatars with a capped overflow count. Use it for participants, reviewers, and assignees where individual names are secondary.

## Usage

```svelte
<AvatarGroup items={reviewers} max={4} />
```

Items accept `src`, `alt`, `initials`, `status`, and `statusLabel` for image, fallback, and presence rendering. The overflow indicator summarises the remaining count. Set `size` to match the row and `ariaLabel` to name the group.

## Accessibility

The group has an accessible label, and each avatar keeps its own image alternative and presence label. The overflow count is not a substitute for a complete text list when identity is essential; provide one nearby if needed.

## Related

Use `Avatar` for one person and `UserChip` when each person needs a visible name or action.
