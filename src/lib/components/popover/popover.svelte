<script lang="ts" module>
	import type { Snippet } from 'svelte';

	export type PopoverTriggerProps = Record<string, unknown>;
	export type PopoverSide = 'top' | 'right' | 'bottom' | 'left';
	export type PopoverAlign = 'start' | 'center' | 'end';

	export type Props = {
		/** Trigger renderer. */
		trigger: Snippet<[PopoverTriggerProps]>;
		/** Main content. */
		children?: Snippet;
		/** Accessible label for the popover surface. */
		ariaLabel?: string;
		/** Controls whether the surface is open. */
		open?: boolean;
		/** Called when the open state changes. */
		onOpenChange?: (open: boolean) => void;
		/** Preferred side of the trigger. */
		side?: PopoverSide;
		/** Preferred alignment against the trigger. */
		align?: PopoverAlign;
		/** Offset from the trigger. */
		sideOffset?: number;
		/** Offset along the alignment axis. */
		alignOffset?: number;
		/** Whether focus is trapped inside the popover. */
		trapFocus?: boolean;
		/** Additional classes for the popover content, which has no separate root element. */
		class?: string;
		/** Additional classes for the content region. */
		contentClass?: string;
	};
</script>

<script lang="ts">
	import { Popover as BitsPopover } from 'bits-ui';
	import { cls } from '../../utils/index.js';

	let {
		trigger,
		children,
		ariaLabel,
		open = $bindable(false),
		onOpenChange,
		side = 'bottom',
		align = 'center',
		sideOffset = 6,
		alignOffset,
		trapFocus = false,
		class: className,
		contentClass,
	}: Props = $props();
</script>

<BitsPopover.Root bind:open {onOpenChange}>
	<BitsPopover.Trigger>
		{#snippet child({ props })}
			{@render trigger(props)}
		{/snippet}
	</BitsPopover.Trigger>

	<BitsPopover.Portal>
		<BitsPopover.Content
			aria-label={ariaLabel}
			{side}
			{align}
			{sideOffset}
			{alignOffset}
			{trapFocus}
			data-slot="popover-content"
			class={cls(
				'z-50 w-72 rounded-lg border bg-popover p-4 text-popover-foreground shadow-md',
				'origin-(--bits-popover-content-transform-origin) data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95',
				className,
				contentClass,
			)}
		>
			{@render children?.()}
		</BitsPopover.Content>
	</BitsPopover.Portal>
</BitsPopover.Root>
