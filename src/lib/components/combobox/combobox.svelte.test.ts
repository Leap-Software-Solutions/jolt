import { mount, tick, unmount } from 'svelte';
import { expect, test } from 'vitest';
import { userEvent } from 'vitest/browser';
import ComboboxTest from './combobox.test.svelte';

test('filters locally and selects an item', async () => {
	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(ComboboxTest, { target });
	const input = target.querySelector<HTMLInputElement>('[data-slot="combobox-input"]');

	expect(input).not.toBeNull();

	await userEvent.click(input!);
	await userEvent.type(input!, 'grace');
	await tick();

	const items = Array.from(document.querySelectorAll<HTMLElement>('[data-slot="combobox-item"]'));
	expect(items).toHaveLength(1);
	expect(items[0].textContent).toContain('Grace Hopper');

	await userEvent.click(items[0]);
	await tick();

	expect(target.querySelector('[data-testid="value"]')?.textContent).toBe('Grace Hopper');

	unmount(app);
	target.remove();
});

test('forwards field wiring and invalid styling to the input', async () => {
	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(ComboboxTest, {
		target,
		props: { id: 'assignee', describedBy: 'assignee-hint', invalid: true },
	});
	const input = target.querySelector<HTMLInputElement>('[data-slot="combobox-input"]');

	expect(input?.id).toBe('assignee');
	expect(input?.getAttribute('aria-describedby')).toBe('assignee-hint');
	expect(input?.getAttribute('aria-invalid')).toBe('true');
	expect(input?.classList.contains('border-destructive')).toBe(true);

	unmount(app);
	target.remove();
});

test('clears the selected value when clearable', async () => {
	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(ComboboxTest, { target, props: { clearable: true } });
	const input = target.querySelector<HTMLInputElement>('[data-slot="combobox-input"]');

	await userEvent.click(input!);
	await userEvent.type(input!, 'grace');
	await tick();
	await userEvent.keyboard('{ArrowDown}{Enter}');
	await tick();

	expect(target.querySelector('[data-testid="value"]')?.textContent).toBe('Grace Hopper');

	const clear = target.querySelector('[data-slot="combobox-clear"]');
	expect(clear).not.toBeNull();
	await userEvent.click(clear!);
	await tick();

	expect(target.querySelector('[data-testid="value"]')?.textContent).toBe('none');
	expect(input?.value).toBe('');
	expect(target.querySelector('[data-slot="combobox-clear"]')).toBeNull();

	unmount(app);
	target.remove();
});

test('does not show a clear button when clearable is false or no value is selected', async () => {
	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(ComboboxTest, { target });
	await tick();

	expect(target.querySelector('[data-slot="combobox-clear"]')).toBeNull();

	unmount(app);
	target.remove();
});
