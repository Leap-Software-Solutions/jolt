`DataTable` is the TanStack-backed table for interactive data sets. Use it when columns, sorting, selection, or large row counts need behaviour beyond the static `Table`.

## Usage

```svelte
<DataTable {data} {columns} />
```

Columns are typed and can render custom cells. Set `selectionMode` to `single` or `multiple`, bind `selectedIds`, and pass `getRowId` for stable selection across sorting. `virtualize={{ height: 320 }}` opts into a measured, fixed-height viewport; `loading` keeps the header and shows skeleton rows.

## Accessibility

Keep a `caption` for the table's purpose. Selection uses a labelled checkbox column, and the header remains sticky in the virtualized viewport. Provide `getRowId` so selection and focus survive data refreshes.

## Related

Use `Table` for static content, `Pagination` for server-side paging, and `EmptyState` when the data surface has no results.
