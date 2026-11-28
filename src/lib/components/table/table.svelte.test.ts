import { mount, tick, unmount } from 'svelte';
import { expect, test } from 'vitest';
import Table from './table.svelte';

type Engineer = {
	name: string;
	role: string;
};

const columns = [
	{ id: 'name', header: 'Name', accessor: (row: Engineer) => row.name },
	{ id: 'role', header: 'Role', accessor: (row: Engineer) => row.role },
];

test('renders rows and a screen-reader caption', async () => {
	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(Table, {
		target,
		props: {
			data: [{ name: 'Ada Lovelace', role: 'Engineering' }],
			columns,
			caption: 'Engineers',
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

	const app = mount(Table, { target, props: { data: [], columns } });
	await tick();

	expect(target.textContent).toContain('No results.');

	unmount(app);
	target.remove();
});
