<script lang="ts" module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import componentDocs from './label.docs.md?raw';
	import Label from './label.svelte';

	const { Story } = defineMeta({
		title: 'Forms/Label',
		component: Label,
		tags: ['autodocs'],
		parameters: {
			docs: {
				description: { component: componentDocs },
			},
			layout: 'centered',
		},
	});
</script>

<Story name="Default">Email address</Story>
