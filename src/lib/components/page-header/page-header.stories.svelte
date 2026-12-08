<script lang="ts" module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Badge from '../badge/badge.svelte';
	import Breadcrumb from '../breadcrumb/breadcrumb.svelte';
	import Button from '../button/button.svelte';
	import componentDocs from './page-header.docs.md?raw';
	import PageHeader, { type Props as PageHeaderProps } from './page-header.svelte';

	const breadcrumbItems = [
		{ label: 'Projects', href: '#' },
		{ label: 'Jolt', current: true },
	];

	const { Story } = defineMeta({
		title: 'Patterns/Page Header',
		component: PageHeader,
		tags: ['autodocs'],
		parameters: {
			docs: {
				description: { component: componentDocs },
			},
			layout: 'centered',
		},
		args: {
			title: 'Design system',
			description: 'Keep product teams aligned on the same components, tokens, and patterns.',
		},
	});
</script>

{#snippet template(args: Omit<PageHeaderProps, 'breadcrumb' | 'actions'>)}
	<div class="w-[42rem]">
		<PageHeader {...args}>
			{#snippet breadcrumb()}
				<Breadcrumb items={breadcrumbItems} />
			{/snippet}

			{#snippet actions()}
				<Button variant="outline">Edit</Button>
				<Button>New project</Button>
			{/snippet}
		</PageHeader>
	</div>
{/snippet}

<Story name="Default" {template} />

{#snippet minimalTemplate(args: Omit<PageHeaderProps, 'breadcrumb' | 'actions'>)}
	<div class="w-[42rem]">
		<PageHeader {...args} />
	</div>
{/snippet}

<Story name="Minimal" template={minimalTemplate} />

{#snippet customTitleTemplate()}
	<div class="w-[42rem]">
		<PageHeader description="Shared foundations for every application.">
			{#snippet titleSnippet()}
				<span class="inline-flex flex-wrap items-center gap-2">
					Design system
					<Badge label="Beta" variant="secondary" />
				</span>
			{/snippet}
		</PageHeader>
	</div>
{/snippet}

<Story name="Custom title" template={customTitleTemplate} />

{#snippet editableTitleTemplate()}
	<div class="w-[42rem]">
		<PageHeader
			title="Design system"
			description="Shared foundations for every application."
			editableTitle
		/>
	</div>
{/snippet}

<Story name="Editable title" template={editableTitleTemplate} />
