`Pagination` moves through a paged data set. Use it below tables, lists, and search results when the total count is known.

## Usage

```svelte
<Pagination count={240} perPage={20} bind:page />
```

The component derives the page count from `count` and `perPage`; `siblingCount` controls how many page buttons surround the current page. `orientation="vertical"` is available for narrow side rails. Use `buttonClass` and `activeClass` for surface-specific styling.

## Accessibility

The navigation has a label, and the current page is exposed as the active page. Previous and next controls have default labels that can be overridden. Keep the page size stable while the reader pages; changing it should reset or deliberately preserve the page.

## Related

Use `DataTable` for the data surface and `Breadcrumb` for hierarchical location rather than page position.
