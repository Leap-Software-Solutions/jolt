<script lang="ts">
	import CommandPalette, { type CommandPaletteGroup } from './command-palette.svelte';

	let open = $state(false);
	let picked = $state('none');
	let openEvents = $state<boolean[]>([]);

	const groups: CommandPaletteGroup[] = [
		{
			heading: 'Actions',
			items: [
				{ value: 'save', label: 'Save changes', onSelect: () => (picked = 'save') },
				{ value: 'delete', label: 'Delete changes', onSelect: () => (picked = 'delete') },
			],
		},
	];
</script>

<CommandPalette bind:open {groups} onOpenChange={(next) => (openEvents = [...openEvents, next])}>
	{#snippet trigger(props)}
		<button {...props} type="button">Open commands</button>
	{/snippet}
</CommandPalette>
<span data-testid="picked">{picked}</span>
<span data-testid="open">{open}</span>
<span data-testid="open-events">{openEvents.join(',')}</span>
