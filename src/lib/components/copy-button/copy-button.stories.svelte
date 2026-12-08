<script lang="ts" module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import componentDocs from './copy-button.docs.md?raw';
	import type { Props as CopyButtonProps } from './copy-button.svelte';
	import CopyButton from './copy-button.svelte';

	const { Story } = defineMeta({
		title: 'Actions/Copy Button',
		component: CopyButton,
		tags: ['autodocs'],
		parameters: {
			docs: {
				description: { component: componentDocs },
			},
			layout: 'centered',
		},
		args: {
			value: 'https://leap.online/invite/retro-42',
			onCopy: () => {},
			onError: () => {},
		},
	});
</script>

{#snippet template(args: Omit<CopyButtonProps, 'onCopy' | 'onError'>)}
	<CopyButton {...args} />
{/snippet}

{#snippet asyncTemplate(args: Omit<CopyButtonProps, 'getValue' | 'onCopy' | 'onError'>)}
	<CopyButton
		{...args}
		getValue={async () => {
			await new Promise((resolve) => setTimeout(resolve, 700));
			return 'https://api.example.com/v1/export';
		}}
	/>
{/snippet}

<Story name="Default" {template} />

<Story name="With label" args={{ label: 'Copy invite link' }} {template} />

<Story
	name="Async value"
	args={{ value: undefined, label: 'Copy export', copyLabel: 'Copy export' }}
	template={asyncTemplate}
/>

<Story name="Outline" args={{ label: 'Copy invite link', variant: 'outline' }} {template} />

<Story name="Disabled" args={{ label: 'Copy invite link', disabled: true }} {template} />
