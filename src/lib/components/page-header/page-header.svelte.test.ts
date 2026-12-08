import { mount, tick, unmount } from 'svelte';
import { expect, test } from 'vitest';
import { userEvent } from 'vitest/browser';
import PageHeader from './page-header.svelte';
import PageHeaderTest from './page-header.test.svelte';

test('renders the title, description, and actions', async () => {
	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(PageHeader, {
		target,
		props: {
			title: 'Design system',
			description: 'Shared foundations for every application.',
		},
	});
	await tick();

	expect(target.querySelector('h1')?.textContent).toBe('Design system');
	expect(target.querySelector('p')?.textContent).toBe('Shared foundations for every application.');

	unmount(app);
	target.remove();
});

test('renders custom title content from a snippet', async () => {
	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(PageHeaderTest, { target, props: { useTitleSnippet: true } });
	await tick();

	expect(target.querySelector('h1')?.textContent).toContain('Custom title');
	expect(target.querySelector('[data-testid="title-snippet"]')).not.toBeNull();
	expect(target.querySelector('h1')?.textContent).not.toContain('Ignored');

	unmount(app);
	target.remove();
});

test('edits the title with InlineEdit and emits the new value', async () => {
	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(PageHeaderTest, { target, props: { editableTitle: true } });
	await tick();

	const display = target.querySelector<HTMLButtonElement>('[data-slot="inline-edit-display"]');
	expect(display?.closest('h1')).not.toBeNull();
	expect(display?.getAttribute('aria-label')).toBe('Edit title: Design system');

	await userEvent.click(display!);
	await tick();

	const input = target.querySelector<HTMLInputElement>('[data-slot="inline-edit-input"]');
	await userEvent.fill(input!, 'Updated design system');
	await userEvent.keyboard('{Enter}');
	await tick();

	expect(target.querySelector('[data-testid="title"]')?.textContent).toBe('Updated design system');
	expect(target.querySelector('[data-testid="changes"]')?.textContent).toBe(
		'Updated design system',
	);
	expect(target.querySelector('h1')?.textContent).toContain('Updated design system');

	unmount(app);
	target.remove();
});
