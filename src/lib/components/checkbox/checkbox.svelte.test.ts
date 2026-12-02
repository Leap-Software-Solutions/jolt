import { mount, tick, unmount } from 'svelte';
import { expect, test } from 'vitest';
import { userEvent } from 'vitest/browser';
import CheckboxTest from './checkbox.test.svelte';

test('toggles the bound checked state', async () => {
	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(CheckboxTest, { target });
	const control = target.querySelector<HTMLButtonElement>('[data-slot="checkbox-control"]');

	expect(control).not.toBeNull();
	expect(control?.getAttribute('aria-checked')).toBe('false');

	const labelId = control?.getAttribute('aria-labelledby');
	expect(labelId).toBeTruthy();
	expect(target.querySelector(`#${labelId}`)?.textContent).toBe('Accept terms');

	await userEvent.click(control!);
	await tick();

	expect(control?.getAttribute('aria-checked')).toBe('true');
	expect(target.querySelector('[data-testid="checked"]')?.textContent).toBe('true');

	unmount(app);
	target.remove();
});
