`Toggle` is a standalone pressed-state button. Use it for a binary formatting option, a view switch, or any control that stays active until it is pressed again.

## Usage

```svelte
<Toggle bind:pressed ariaLabel="Bold">Bold</Toggle>
```

Use `default` for an unframed toolbar control and `outline` when the control needs a visible boundary. The `sm`, `default`, and `lg` sizes share the button height scale; `ariaLabel` is required for icon-only content. `triggerProps` forwards attributes when Toggle is used as the trigger for another primitive.

## Accessibility

The control exposes `aria-pressed`; the visual state is not the only signal. Pair an icon-only toggle with a tooltip, and keep its accessible label stable across states.

## Related

Use `ToggleGroup` for a set of related toggles, `Button` for a one-off action, and `Switch` for an immediately applied setting.
