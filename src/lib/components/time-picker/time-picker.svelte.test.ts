import { Time } from '@internationalized/date';
import { mount, tick, unmount } from 'svelte';
import { expect, test } from 'vitest';
import TimePicker from './time-picker.svelte';

test('wires the label, hint, and error to the segmented field', async () => {
	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(TimePicker, {
		target,
		props: {
			value: new Time(9, 30),
			label: 'Meeting time',
			hint: 'Use the local timezone.',
			error: 'Choose a future time.',
		},
	});
	await tick();

	const input = target.querySelector<HTMLInputElement>('[data-slot="time-picker-input"]');
	const describedBy = input?.getAttribute('aria-describedby') ?? '';

	expect(input?.getAttribute('aria-labelledby')).toBeTruthy();
	expect(describedBy.split(' ')).toHaveLength(1);
	expect(describedBy).toContain('error');
	expect(input?.getAttribute('aria-invalid')).toBe('true');
	expect(target.querySelector('[role="alert"]')?.textContent).toContain('Choose a future time.');
	expect(target.textContent).not.toContain('Use the local timezone.');

	unmount(app);
	target.remove();
});
