import { mount, tick, unmount } from 'svelte';
import { expect, test } from 'vitest';
import { buttonVariants } from './button.svelte';
import ButtonTest from './button.test.svelte';

test('renders its label with the default variant classes', () => {
	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(ButtonTest, { target });
	const button = target.querySelector('button');

	expect(button).not.toBeNull();
	expect(button?.textContent).toContain('Click me');
	expect(button?.className).toContain('bg-primary');

	unmount(app);
	target.remove();
});

test('builds brand variant classes', () => {
	expect(buttonVariants({ variant: 'brand' })).toContain('bg-brand');
});

test('prevents activation when a link is disabled', async () => {
	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(ButtonTest, {
		target,
		props: { disabled: true, href: '#destination' },
	});
	const link = target.querySelector('a');

	expect(link?.getAttribute('aria-disabled')).toBe('true');
	expect(link?.getAttribute('tabindex')).toBe('-1');
	expect(link?.getAttribute('href')).toBeNull();

	link?.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
	await tick();
	expect(target.querySelector('[data-testid="click-count"]')?.textContent).toBe('0');

	unmount(app);
	target.remove();
});
