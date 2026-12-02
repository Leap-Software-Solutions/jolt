<script lang="ts">
	import Button from './button.svelte';

	let { disabled = false, href }: { disabled?: boolean; href?: string } = $props();
	let clickCount = $state(0);
</script>

<Button {disabled} {href} onclick={() => clickCount++}>Click me</Button>
<span data-testid="click-count">{clickCount}</span>
