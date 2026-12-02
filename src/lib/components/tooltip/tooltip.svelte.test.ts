import { mount, unmount } from 'svelte';
import { expect, test, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import TooltipTest from './tooltip.test.svelte';

test('opens the tooltip on hover', async () => {
	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(TooltipTest, { target });
	const button = target.querySelector<HTMLButtonElement>('button');

	expect(button).not.toBeNull();

	await userEvent.hover(button!);
	await vi.waitFor(() => {
		expect(document.body.textContent).toContain('Copy message');
	});
	expect(
		document.querySelector('[data-slot="tooltip-content"]')?.classList.contains('custom-tooltip'),
	).toBe(true);

	unmount(app);
	target.remove();
});
