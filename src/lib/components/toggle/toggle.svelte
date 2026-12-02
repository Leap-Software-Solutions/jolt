<script lang="ts" module>
	import type { Snippet } from 'svelte';
	import type {
		ToggleSize as ToggleSizeValue,
		ToggleVariant as ToggleVariantValue,
	} from './toggle-variants.js';

	export type { ToggleSize, ToggleVariant } from './toggle-variants.js';

	export type Props = {
		/** Whether the control is pressed. */
		pressed?: boolean;
		/** Called when the pressed state changes. */
		onPressedChange?: (pressed: boolean) => void;
		/** Visual treatment. */
		variant?: ToggleVariantValue;
		/** Visual size. */
		size?: ToggleSizeValue;
		/** Disables the control. */
		disabled?: boolean;
		/** Accessible label when no visible label is present. */
		ariaLabel?: string;
		/** Native button type. */
		type?: 'button' | 'submit' | 'reset';
		/** Main content. */
		children?: Snippet;
		/** Additional classes for the outer element. */
		class?: string;
		/** Attributes supplied by a trigger composition such as Tooltip. */
		triggerProps?: Record<string, unknown>;
	};
</script>

<script lang="ts">
	import { Toggle as BitsToggle } from 'bits-ui';
	import { cls } from '../../utils/index.js';
	import { toggleVariants } from './toggle-variants.js';

	let {
		pressed = $bindable(false),
		onPressedChange,
		variant = 'default',
		size = 'default',
		disabled,
		ariaLabel,
		type = 'button',
		children,
		class: className,
		triggerProps,
	}: Props = $props();

	const classes = $derived(cls(toggleVariants({ variant, size }), className));
</script>

<BitsToggle.Root
	{...triggerProps}
	bind:pressed
	{onPressedChange}
	{disabled}
	{type}
	aria-label={ariaLabel}
	data-slot="toggle"
	class={classes}
>
	{@render children?.()}
</BitsToggle.Root>
