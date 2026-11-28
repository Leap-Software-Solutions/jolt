<script lang="ts" module>
	export type ToastTheme = 'light' | 'dark' | 'system';
	export type ToastPosition =
		'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top-center' | 'bottom-center';

	export type Props = {
		/** Placement of the surface. */
		position?: ToastPosition;
		/** Visual theme. */
		theme?: ToastTheme;
		/** Duration label or value. */
		duration?: number;
		/** Whether the close control is shown. */
		closeButton?: boolean;
		/** Number of toasts kept visible. */
		visibleToasts?: number;
		/** Whether the toast stack is expanded. */
		expand?: boolean;
		/** Offset from the viewport edge. */
		offset?: number | string;
		/** Offset from the viewport edge on mobile. */
		mobileOffset?: number | string;
		/** Additional classes for the outer element. */
		class?: string;
	};
</script>

<script lang="ts">
	import { Toaster, type ToasterProps } from 'svelte-sonner';
	import { cls } from '../../utils/index.js';

	let {
		position = 'bottom-right',
		theme = 'system',
		duration = 4000,
		closeButton = true,
		visibleToasts = 3,
		expand = false,
		offset = 24,
		mobileOffset = 16,
		class: className,
	}: Props = $props();

	const style = $derived(
		[
			'font-family: var(--font-sans)',
			'--normal-bg: var(--popover)',
			'--normal-border: var(--border)',
			'--normal-text: var(--popover-foreground)',
			'--border-radius: var(--radius-lg)',
			'--toast-close-button-start: unset',
			'--toast-close-button-end: 0',
			'--toast-close-button-transform: translate(35%, -35%)',
		].join('; '),
	);

	const toastOptions: ToasterProps['toastOptions'] = {
		classes: {
			description: 'text-muted-foreground!',
			closeButton: 'border-border! bg-popover! text-foreground!',
		},
	};
</script>

<Toaster
	{position}
	{theme}
	{duration}
	{closeButton}
	{visibleToasts}
	{expand}
	{offset}
	{mobileOffset}
	{style}
	{toastOptions}
	class={cls('font-sans', className)}
/>
