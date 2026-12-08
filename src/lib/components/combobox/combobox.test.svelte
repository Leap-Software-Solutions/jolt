<script lang="ts">
	import Combobox from './combobox.svelte';

	type Engineer = {
		id: string;
		name: string;
	};

	const engineers: Engineer[] = [
		{ id: 'ada', name: 'Ada Lovelace' },
		{ id: 'grace', name: 'Grace Hopper' },
		{ id: 'alan', name: 'Alan Turing' },
	];

	let {
		value = $bindable<Engineer | undefined>(),
		id,
		describedBy,
		invalid,
		clearable,
		clearLabel,
	}: {
		value?: Engineer;
		id?: string;
		describedBy?: string;
		invalid?: boolean;
		clearable?: boolean;
		clearLabel?: string;
	} = $props();
</script>

<Combobox
	items={engineers}
	bind:value
	getKey={(engineer) => engineer.id}
	getLabel={(engineer) => engineer.name}
	ariaLabel="Engineer"
	placeholder="Search engineers"
	{id}
	{describedBy}
	{invalid}
	{clearable}
	{clearLabel}
/>
<span data-testid="value">{value?.name ?? 'none'}</span>
