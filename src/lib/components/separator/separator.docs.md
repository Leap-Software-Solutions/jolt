`Separator` is a thin divider between content or controls. Use it to clarify grouping without adding a heading or card boundary.

## Usage

```svelte
<Separator class="my-4" />
<Separator orientation="vertical" />
```

The default separator is horizontal. Set `orientation="vertical"` in toolbars and inline groups. Use spacing classes to control the surrounding rhythm rather than baking margins into the component.

## Accessibility

A separator can be purely decorative or structural. Set `decorative` when the line has no semantic meaning; otherwise it exposes a separator role. Do not use a separator as the only way to communicate a section boundary that assistive technology needs.

## Related

Use `Card` for a complete content grouping and `Tabs` or `Breadcrumb` when the structure itself carries navigation meaning.
