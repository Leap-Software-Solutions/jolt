import { mount, tick, unmount } from 'svelte';
import { expect, test } from 'vitest';
import Markdown from './markdown.svelte';

test('renders markdown and removes unsafe HTML', async () => {
	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(Markdown, {
		target,
		props: {
			content:
				'## Safe heading\n\nA paragraph with **bold** text.\n\n<script>alert("unsafe")</script>',
		},
	});
	await tick();

	expect(target.querySelector('h2')?.textContent).toBe('Safe heading');
	expect(target.querySelector('strong')?.textContent).toBe('bold');
	expect(target.querySelector('script')).toBeNull();
	expect(target.textContent).not.toContain('unsafe');

	unmount(app);
	target.remove();
});

test('highlights fenced code', async () => {
	const target = document.createElement('div');
	document.body.appendChild(target);

	const app = mount(Markdown, {
		target,
		props: { content: '```typescript\nconst answer: number = 42;\n```' },
	});
	await tick();

	expect(target.querySelector('pre code')?.textContent).toContain('const answer');
	expect(target.querySelector('pre code .hljs-keyword')).not.toBeNull();

	unmount(app);
	target.remove();
});
