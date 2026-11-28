`TagsInput` accepts arbitrary strings as removable chips. Use it for labels, keywords, and free-form lists where the allowed values are not a fixed item array.

## Usage

```svelte
<TagsInput bind:value ariaLabel="Labels" />
```

Enter adds the current text. `separators` adds other commit keys, and paste splits multi-value text. `validate`, `normalize`, `maxTags`, and `allowDuplicates` control what becomes a tag; `onInvalid` reports rejected values and the reason. `commitOnBlur` decides whether leaving the field adds the draft.

## Accessibility

Each chip has a labelled remove button and announcements for add/remove actions. Provide a visible label or `ariaLabel`, and connect hint or error text through `describedBy`. Keep validation messages specific enough to explain why a tag was rejected.

## Related

Use `EmailInput` for address lists and `MultiSelect` when the values come from a fixed set.
