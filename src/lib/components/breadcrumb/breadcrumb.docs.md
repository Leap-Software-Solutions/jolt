`Breadcrumb` shows the path to the current page. Use it on detail pages and deep navigation surfaces where the reader may need to move up a level.

## Usage

```svelte
<Breadcrumb {items} maxItems={4} />
```

Items are `{ label, href?, icon?, current? }`. Set `maxItems` to collapse the middle of a long path into an overflow menu; the current item should not be a link. Use `separator`, `itemClass`, and `linkClass` for presentation.

## Accessibility

The breadcrumb is wrapped in a navigation landmark with an accessible label. The current item is marked as the current page, and the overflow menu has its own label. Keep the path short enough to scan.

## Related

Use `NavigationMenu` for top-level sections and `PageHeader` for the page title and actions.
