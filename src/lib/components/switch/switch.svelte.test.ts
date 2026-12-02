import { mount, tick, unmount } from 'svelte';
import { expect, test } from 'vitest';
import { userEvent } from 'vitest/browser';
import SwitchTest from './switch.test.svelte';

test('toggles the bound checked state', async () => {
	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(SwitchTest, { target });
	const control = target.querySelector<HTMLButtonElement>('[data-slot="switch-control"]');

	expect(control).not.toBeNull();
	expect(control?.getAttribute('aria-checked')).toBe('false');

	const descriptionId = control?.getAttribute('aria-describedby');
	expect(descriptionId).toBeTruthy();
	expect(target.querySelector(`#${descriptionId}`)?.textContent).toBe(
		'Receive a notification when activity changes',
	);

	await userEvent.click(control!);
	await tick();

	expect(control?.getAttribute('aria-checked')).toBe('true');
	expect(target.querySelector('[data-testid="checked"]')?.textContent).toBe('true');

	unmount(app);
	target.remove();
});

test('associates the visible label with the control', async () => {
	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(SwitchTest, { target });
	await tick();
	const control = target.querySelector<HTMLButtonElement>('[data-slot="switch-control"]');
	const labelId = control?.getAttribute('aria-labelledby');

	expect(labelId).toBeTruthy();
	expect(target.querySelector(`#${labelId}`)?.textContent).toBe('Enable notifications');

	unmount(app);
	target.remove();
});
