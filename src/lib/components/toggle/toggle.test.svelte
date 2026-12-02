<script lang="ts">
	import Toggle from './toggle.svelte';

	let pressed = $state(false);
</script>

<Toggle bind:pressed ariaLabel="Bold">Bold</Toggle>
<span data-testid="pressed">{pressed}</span>
