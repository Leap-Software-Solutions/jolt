`Kbd` renders keyboard shortcut labels. Use it in help text, menus, and command surfaces where a shortcut is worth showing.

## Usage

```svelte
<Kbd>⌘</Kbd> <Kbd>K</Kbd>
```

The `size` prop matches compact and default text. Keep the symbols literal and place the component inside a sentence or shortcut row rather than using it as a button.

## Accessibility

Shortcut text is read literally by screen readers; use the platform's conventional symbols and provide the full action name nearby. Do not make the Kbd element focusable unless it is part of an actual control.

## Related

Use `Button` for an actionable command and `Tooltip` when a shortcut needs a short explanation.
