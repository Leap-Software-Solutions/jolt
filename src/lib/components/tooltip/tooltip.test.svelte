<script lang="ts">
	import { Button } from '../button/index.js';
	import Tooltip from './tooltip.svelte';
</script>

<Tooltip text="Copy message" class="custom-tooltip">
	{#snippet trigger(props)}
		<Button {...props} variant="outline">Copy</Button>
	{/snippet}
</Tooltip>
