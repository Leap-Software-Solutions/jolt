<script lang="ts">
	import { Button } from '../button/index.js';
	import { toast } from './index.js';
	import Toast from './toast.svelte';
</script>

<Button
	onclick={() =>
		toast.success('Changes saved', {
			description: 'Your profile is up to date.',
		})}
>
	Show toast
</Button>
<Toast />
