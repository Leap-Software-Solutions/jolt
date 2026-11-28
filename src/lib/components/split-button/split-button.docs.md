`SplitButton` joins a primary action with a menu of related actions. Use it when the primary action is clear but there are a small number of adjacent alternatives.

## Usage

```svelte
<SplitButton label="Publish" items={publishOptions} onAction={publish} />
```

The primary action and the menu share the button styling and remain visually joined. The menu accepts the same typed entries as `DropdownMenu`; use separators and destructive variants to distinguish risky alternatives.

## Accessibility

The primary action and the menu trigger are separate controls with separate accessible names. Set `menuLabel` when “More actions” is not specific enough. The component uses the standard button variants and sizes; it does not support the `link` variant.

## Related

Use `Button` when there is only one action, `DropdownMenu` when every action has equal weight, and `CopyButton` when the action is copying a value.
