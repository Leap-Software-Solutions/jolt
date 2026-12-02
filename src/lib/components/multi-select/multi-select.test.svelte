<script lang="ts">
	import MultiSelect from './multi-select.svelte';

	type Engineer = {
		id: string;
		name: string;
	};

	const engineers: Engineer[] = [
		{ id: 'ada', name: 'Ada Lovelace' },
		{ id: 'grace', name: 'Grace Hopper' },
	];

	let { name, required }: { name?: string; required?: boolean } = $props();

	let value = $state<Engineer[]>([]);
</script>

<MultiSelect
	items={engineers}
	bind:value
	getKey={(engineer) => engineer.id}
	getLabel={(engineer) => engineer.name}
	ariaLabel="Assign engineers"
	{name}
	{required}
/>

<p data-testid="selected">{value.map((engineer) => engineer.name).join(', ')}</p>
