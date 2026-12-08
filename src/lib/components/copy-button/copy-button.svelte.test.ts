import { mount, tick, unmount } from 'svelte';
import { afterEach, expect, test, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import CopyButton from './copy-button.svelte';
import CopyButtonTest from './copy-button.test.svelte';

const originalClipboard = Object.getOwnPropertyDescriptor(navigator, 'clipboard');

afterEach(() => {
	if (originalClipboard) {
		Object.defineProperty(navigator, 'clipboard', originalClipboard);
		return;
	}
	Reflect.deleteProperty(navigator, 'clipboard');
});

function stubClipboard(writeText: (value: string) => Promise<void>): void {
	Object.defineProperty(navigator, 'clipboard', {
		configurable: true,
		value: { writeText },
	});
}

test('copies the value and shows success feedback', async () => {
	const writeText = vi.fn(async (): Promise<void> => {});
	stubClipboard(writeText);

	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(CopyButtonTest, { target });
	await tick();

	const button = target.querySelector<HTMLButtonElement>('button');
	expect(button?.getAttribute('aria-label')).toBe('Copy invite link');

	await userEvent.click(button!);
	await tick();

	expect(writeText).toHaveBeenCalledWith('https://leap.online/invite/retro-42');
	expect(button?.getAttribute('aria-label')).toBe('Copied');
	expect(target.querySelector('[data-testid="copied"]')?.textContent).toBe(
		'https://leap.online/invite/retro-42',
	);
	expect(target.querySelector('[role="status"]')?.textContent).toContain('Copied.');

	unmount(app);
	target.remove();
});

test('switches a labelled button to the copied label', async () => {
	const writeText = vi.fn(async (): Promise<void> => {});
	stubClipboard(writeText);

	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(CopyButtonTest, { target, props: { label: 'Copy invite link' } });
	await tick();

	const button = target.querySelector<HTMLButtonElement>('button');
	expect(button?.textContent).toContain('Copy invite link');

	await userEvent.click(button!);
	await tick();

	expect(button?.textContent).toContain('Copied');

	unmount(app);
	target.remove();
});

test('shows a persistent failure state when the clipboard rejects', async () => {
	const writeText = vi.fn(async (): Promise<void> => {
		throw new Error('Permission denied');
	});
	stubClipboard(writeText);

	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(CopyButtonTest, { target });
	await tick();

	const button = target.querySelector<HTMLButtonElement>('button');
	await userEvent.click(button!);
	await tick();

	expect(button?.getAttribute('aria-label')).toBe('Copy failed');
	expect(target.querySelector('[data-testid="failed"]')?.textContent).toBe('failed');
	expect(target.querySelector('[role="status"]')?.textContent).toContain('Copy failed.');

	unmount(app);
	target.remove();
});

test('disables the button when the clipboard API is unavailable', async () => {
	Object.defineProperty(navigator, 'clipboard', {
		configurable: true,
		value: undefined,
	});

	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(CopyButtonTest, { target });
	await tick();

	const button = target.querySelector<HTMLButtonElement>('button');
	expect(button?.disabled).toBe(true);
	expect(button?.getAttribute('aria-label')).toBe('Clipboard unavailable');

	unmount(app);
	target.remove();
});

test('resolves getValue on request and copies the result', async () => {
	const writeText = vi.fn(async (): Promise<void> => {});
	stubClipboard(writeText);
	const getValue = vi.fn(async () => 'https://api.example.com/export');

	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(CopyButton, {
		target,
		props: { getValue, copyLabel: 'Copy export' },
	});
	await tick();

	const button = target.querySelector<HTMLButtonElement>('button');
	expect(button?.getAttribute('aria-label')).toBe('Copy export');
	expect(getValue).not.toHaveBeenCalled();

	await userEvent.click(button!);
	await tick();

	expect(getValue).toHaveBeenCalledTimes(1);
	expect(writeText).toHaveBeenCalledWith('https://api.example.com/export');
	expect(button?.getAttribute('aria-label')).toBe('Copied');

	unmount(app);
	target.remove();
});

test('shows a loading state while getValue is pending', async () => {
	const writeText = vi.fn(async (): Promise<void> => {});
	stubClipboard(writeText);
	let resolveValue: (value: string) => void = () => {};
	const getValue = vi.fn(
		() =>
			new Promise<string>((resolve) => {
				resolveValue = resolve;
			}),
	);

	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(CopyButton, {
		target,
		props: { getValue, copyLabel: 'Copy export' },
	});
	await tick();

	const button = target.querySelector<HTMLButtonElement>('button');
	await userEvent.click(button!);
	await tick();

	expect(button?.disabled).toBe(true);
	expect(button?.getAttribute('aria-label')).toBe('Loading');
	expect(writeText).not.toHaveBeenCalled();

	resolveValue('https://api.example.com/export');
	await vi.waitFor(() => {
		expect(writeText).toHaveBeenCalledWith('https://api.example.com/export');
		expect(button?.getAttribute('aria-label')).toBe('Copied');
	});

	unmount(app);
	target.remove();
});

test('shows an error when getValue rejects', async () => {
	const writeText = vi.fn(async (): Promise<void> => {});
	stubClipboard(writeText);
	const error = new Error('Network unavailable');
	const getValue = vi.fn(async () => {
		throw error;
	});
	const onError = vi.fn();

	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(CopyButton, {
		target,
		props: { getValue, copyLabel: 'Copy export', onError },
	});
	await tick();

	const button = target.querySelector<HTMLButtonElement>('button');
	await userEvent.click(button!);
	await tick();

	expect(writeText).not.toHaveBeenCalled();
	expect(button?.getAttribute('aria-label')).toBe('Copy failed');
	expect(onError).toHaveBeenCalledWith(error);

	unmount(app);
	target.remove();
});
