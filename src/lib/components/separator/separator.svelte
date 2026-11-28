<script lang="ts" module>
	export type Props = {
		/** Layout direction. */
		orientation?: 'horizontal' | 'vertical';
		/** Whether the element is decorative. */
		decorative?: boolean;
		/** Additional classes for the outer element. */
		class?: string;
	};
</script>

<script lang="ts">
	import { Separator as BitsSeparator } from 'bits-ui';
	import { cls } from '../../utils/index.js';

	let { class: className, orientation = 'horizontal', decorative }: Props = $props();
</script>

<BitsSeparator.Root
	{orientation}
	{decorative}
	data-slot="separator"
	class={cls(
		'shrink-0 bg-border',
		orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px',
		className,
	)}
/>
