`ReactionBar` displays a supplied set of reactions as toggle chips. It is presentation plus a small optimistic interaction: the consumer owns the reaction list, the available emoji, and the labels.

## Usage

```svelte
<ReactionBar bind:reactions ariaLabel="Message reactions" />
```

Each reaction has a stable `key`, an emoji, a required label, and a count. The component updates the count optimistically and emits the new array through `onReactionsChange`. It does not include an emoji picker or an add-reaction flow.

## Accessibility

Every chip is a toggle with an accessible label that includes the reaction name and count. Active chips expose their pressed state. Keep labels short and avoid relying on the emoji alone.

## Related

Use `Badge` for non-interactive counts and `ToggleGroup` for a fixed set of formatting or view options.
