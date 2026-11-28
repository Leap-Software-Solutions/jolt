`Avatar` represents a person or entity with an image and an initials fallback. Use it in rows, headers, comments, and chat messages where identity needs a compact visual anchor.

## Usage

```svelte
<Avatar alt="Ada Lovelace" src={avatarSrc} status="online" />
```

`alt` is required and supplies the fallback initials when `src` is absent or fails to load. Set `initials` explicitly for names that do not reduce cleanly, and use `size` to match the surrounding row. `status` adds an accessible presence dot.

## Accessibility

The image uses `alt`; the initials fallback remains readable when the image is unavailable. Presence is announced through a separate labelled status. Do not use the avatar as the only label for an interactive control; pair it with a name.

## Related

Use `AvatarGroup` for overlapping teams and `UserChip` when the avatar needs a name, metadata, presence, and removal action.
