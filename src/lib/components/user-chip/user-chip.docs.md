`UserChip` combines an avatar with a name, optional metadata, presence, and an optional remove action. Use it for author rows, selected users, and assignment summaries.

## Usage

```svelte
<UserChip name="Ada Lovelace" initials="AL" meta="Staff engineer" status="online" />
```

Set `size="sm"` in dense rows and `default` when the chip is a primary identity element. Provide `onRemove` to render the remove button; the default label includes the user's name.

## Accessibility

The avatar's accessible name and the user's name are both present. Presence has a separate label, and remove is a labelled button. Do not make the whole chip interactive while also nesting the remove action inside it.

## Related

Use `Avatar` for identity without text, `AvatarGroup` for teams, and `FeedItem` when the user is part of an activity row.
