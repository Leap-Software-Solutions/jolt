import { type Component, mount, tick, unmount } from 'svelte';
import { expect, test } from 'vitest';
import Table from './table.svelte';
import type { Props as TableProps, TableColumn } from './types.js';

type Engineer = {
	name: string;
	role: string;
};

const columns: TableColumn<Engineer>[] = [
	{ id: 'name', header: 'Name', accessor: (row) => row.name },
	{ id: 'role', header: 'Role', accessor: (row) => row.role },
];

const TableEngineers = Table as unknown as Component<TableProps<Engineer>>;

test('renders rows and a screen-reader caption', async () => {
	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(TableEngineers, {
		target,
		props: {
			data: [{ name: 'Ada Lovelace', role: 'Engineering' }],
			columns,
			caption: 'Engineers',
			getRowId: (row) => row.name,
		},
	});
	await tick();

	expect(target.querySelector('caption')?.textContent).toBe('Engineers');
	expect(target.querySelectorAll('[data-slot="table-row"]')).toHaveLength(1);
	expect(target.textContent).toContain('Ada Lovelace');

	unmount(app);
	target.remove();
});

test('renders the empty state when there are no rows', async () => {
	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(TableEngineers, { target, props: { data: [], columns } });
	await tick();

	expect(target.textContent).toContain('No results.');

	unmount(app);
	target.remove();
});
