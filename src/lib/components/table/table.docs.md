`Table` is the lightweight static table. Use it for read-only data where a full TanStack table would add unnecessary behaviour.

## Usage

```svelte
<Table {data} {columns} caption="Engineers and contribution totals" />
```

Columns are typed and can use a custom `cell` snippet. `empty` replaces the body when there are no rows. The table handles horizontal overflow without taking over the page.

## Accessibility

Provide a `caption` or a nearby heading that identifies the table. Keep header cells meaningful and do not use tables for layout. The empty state should explain why there are no rows.

## Related

Use `DataTable` for sorting, selection, loading, and virtualization, and `DescriptionList` for label/value metadata.
