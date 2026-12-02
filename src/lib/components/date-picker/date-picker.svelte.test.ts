import { mount, tick, unmount } from 'svelte';
import { expect, test } from 'vitest';
import { userEvent } from 'vitest/browser';
import DatePickerTest from './date-picker.test.svelte';

test('selects a date, closes, and notifies open change callbacks', async () => {
	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(DatePickerTest, { target });
	const trigger = target.querySelector<HTMLButtonElement>('button');

	expect(trigger).not.toBeNull();

	await userEvent.click(trigger!);
	await tick();

	const date = document.querySelector<HTMLElement>(
		'[data-slot="calendar"] [role="button"][data-value="2026-11-07"]',
	);

	expect(date).not.toBeNull();

	await userEvent.click(date!);
	await tick();

	expect(target.querySelector('[data-testid="date"]')?.textContent).toBe('2026-11-07');
	expect(trigger?.getAttribute('aria-expanded')).toBe('false');
	expect(target.querySelector('[data-testid="open-events"]')?.textContent).toBe('true,false');

	unmount(app);
	target.remove();
});
