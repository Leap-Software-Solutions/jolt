<script lang="ts">
	import PageHeader from './page-header.svelte';

	let {
		editableTitle = false,
		useTitleSnippet = false,
	}: { editableTitle?: boolean; useTitleSnippet?: boolean } = $props();

	let title = $state('Design system');
	let changes = $state<string[]>([]);
</script>

{#if useTitleSnippet}
	<PageHeader title="Ignored">
		{#snippet titleSnippet()}
			<span data-testid="title-snippet">Custom title</span>
		{/snippet}
	</PageHeader>
{:else}
	<PageHeader
		bind:title
		{editableTitle}
		description="Shared foundations for every application."
		onTitleChange={(next) => (changes = [...changes, next])}
	/>
{/if}

<span data-testid="title">{title}</span>
<span data-testid="changes">{changes.join('|')}</span>
