<script lang="ts" module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { expect, userEvent, within } from 'storybook/test';
	import componentDocs from './pagination.docs.md?raw';
	import Pagination, { type Props as PaginationProps } from './pagination.svelte';

	const { Story } = defineMeta({
		title: 'Navigation/Pagination',
		component: Pagination,
		tags: ['autodocs'],
		parameters: {
			docs: {
				description: { component: componentDocs },
			},
			layout: 'centered',
		},
		args: {
			count: 100,
			perPage: 10,
		},
	});

	type TemplateArgs = Omit<PaginationProps, 'page'>;
</script>

<script lang="ts">
	let page = $state(1);
</script>

{#snippet template(args: TemplateArgs)}
	<div class="grid justify-items-center gap-2">
		<Pagination {...args} bind:page />
		<p class="text-xs text-muted-foreground">Page {page}</p>
	</div>
{/snippet}

<Story
	name="Default"
	{template}
	play={async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await userEvent.click(canvas.getByRole('button', { name: 'Next page' }));
		await expect(canvas.getByText('Page 2')).toBeInTheDocument();
	}}
/>

<Story name="Few pages" args={{ count: 35, perPage: 10 }} {template} />

<Story name="Many pages" args={{ count: 1000, perPage: 25, siblingCount: 2 }} {template} />
