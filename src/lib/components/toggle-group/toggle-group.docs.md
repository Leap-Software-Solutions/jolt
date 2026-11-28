`ToggleGroup` coordinates a set of related pressed controls. Use it for formatting tools, density controls, or a small view switcher where the options belong together.

## Usage

```svelte
<ToggleGroup items={formats} bind:value ariaLabel="Text formatting" />
```

Use `type="multiple"` when several options can be active at once. Vertical orientation, roving focus, and loop navigation are available for toolbars and narrow panels. Items carry their own label, icon, and disabled state.

## Accessibility

The group has a label through `ariaLabel`. Each item is a toggle with an accessible name from its `label` or `ariaLabel`, and keyboard navigation follows the orientation and loop settings. Use `ariaLabel` on icon-only items.

## Related

Use `Toggle` for one independent control and `Tabs` when the options switch between content panels rather than formatting states.
