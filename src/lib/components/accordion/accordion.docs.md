`Accordion` is a vertically stacked disclosure list. Use it for FAQs, settings groups, and secondary content that should stay compact until requested.

## Usage

```svelte
<Accordion items={faqs} bind:value />
```

Items are `{ value, title, content?, icon?, disabled? }`. Use `type="multiple"` when several sections can stay open, `headingLevel` to fit the page outline, and the `trigger`/`content` snippets for custom rendering. The component handles focus, keyboard navigation, and height animation.

## Accessibility

The trigger exposes its expanded state and controls the content region. Keep each title descriptive enough to scan while collapsed, and avoid putting essential actions only inside closed panels. Icons are decorative.

## Related

Use `Collapsible` for a single disclosure region and `Tabs` when the reader should switch between alternative views rather than reveal stacked sections.
