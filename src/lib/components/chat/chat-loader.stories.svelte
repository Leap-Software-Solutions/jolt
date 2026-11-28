<script lang="ts" module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import componentDocs from './chat-loader.docs.md?raw';
	import ChatLoader from './chat-loader.svelte';

	const { Story } = defineMeta({
		title: 'Chat/Loader',
		component: ChatLoader,
		tags: ['autodocs'],
		parameters: {
			docs: {
				description: { component: componentDocs },
			},
			layout: 'centered',
		},
	});
</script>

<Story name="Default" />

<Story name="Custom label" args={{ label: 'Looking through the codebase' }} />
