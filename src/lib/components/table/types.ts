import type { Snippet } from 'svelte';

export type TableColumn<T extends object> = {
	/** Stable column identifier. */
	id: string;
	/** Header content. */
	header: string;
	/** Reads the cell value from a row. */
	accessor: (row: T) => unknown;
	/** Formats a cell value for display. */
	format?: (value: unknown, row: T) => string;
	/** Additional classes for cells in this column. */
	class?: string;
	/** Additional classes for the column header. */
	headerClass?: string;
};

export type Props<T extends object> = {
	/** Data rows rendered by the table. */
	data: T[];
	/** Column definitions. */
	columns: TableColumn<T>[];
	/** Accessible description of the table. */
	caption?: string;
	/** Rendered when there are no items to show. */
	empty?: Snippet;
	/** Renders a custom cell for a row and column. */
	cell?: Snippet<[T, TableColumn<T>]>;
	/** Maps a row to its stable key. */
	getRowKey?: (row: T, index: number) => string | number;
	/** Additional classes for cells in this column. */
	class?: string;
	/** Additional classes for the table element. */
	tableClass?: string;
};
