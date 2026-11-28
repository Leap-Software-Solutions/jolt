`EmailInput` is a `TagsInput` preset for entering multiple email addresses. It splits pasted lists, normalises addresses, rejects incomplete values, and removes duplicates.

## Usage

```svelte
<EmailInput bind:value ariaLabel="Invite by email" />
```

The value is an array of normalised addresses. Invalid text stays in the input so the reader can correct it; use `onInvalid` to surface the reason. All `TagsInput` field wiring remains available.

## Accessibility

Provide a visible label or `ariaLabel`, and connect hint or error text through `describedBy`. Explain the accepted separator behaviour only when it is not obvious from the interaction.

## Related

Use `TagsInput` for arbitrary labels and `MultiSelect` when the values come from a fixed list.
