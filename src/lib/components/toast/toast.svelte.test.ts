import { mount, unmount } from 'svelte';
import { expect, test, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { toast } from './index.js';
import ToastTest from './toast.test.svelte';

test('shows and dismisses a toast from the shared helper', async () => {
	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(ToastTest, { target });

	try {
		const trigger = target.querySelector<HTMLButtonElement>('button');
		expect(trigger).not.toBeNull();
		await userEvent.click(trigger!);

		await vi.waitFor(() => {
			expect(document.querySelector('[data-sonner-toast]')?.textContent).toContain('Changes saved');
			expect(document.querySelector('[data-sonner-toast]')?.textContent).toContain(
				'Your profile is up to date.',
			);
		});

		const close = document.querySelector<HTMLButtonElement>('[aria-label="Close toast"]');
		expect(close).not.toBeNull();
		await userEvent.click(close!);
		await vi.waitFor(() => {
			expect(document.querySelector('[data-sonner-toast]')).toBeNull();
		});
	} finally {
		toast.dismiss();
		unmount(app);
		target.remove();
	}
});
