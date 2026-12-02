<script lang="ts" module>
	import type { Component, Snippet } from 'svelte';

	export type RadioGroupItem = {
		/** Value submitted when this option is selected. */
		value: string;
		/** Visible option label. */
		label: string;
		/** Supporting option description. */
		description?: string;
		/** Icon rendered before the label. */
		icon?: Component<{ class?: string }>;
		/** Disables this option. */
		disabled?: boolean;
	};

	export type RadioGroupOrientation = 'horizontal' | 'vertical';

	export type Props = {
		/** Items rendered by the component. */
		items: RadioGroupItem[];
		/** Current value. */
		value?: string;
		/** Called after the value changes. */
		onValueChange?: (value: string) => void;
		/** Layout direction. */
		orientation?: RadioGroupOrientation;
		/** Whether keyboard navigation wraps. */
		loop?: boolean;
		/** Disables the control. */
		disabled?: boolean;
		/** Marks the control as required for form submission. */
		required?: boolean;
		/** Whether the control is read-only. */
		readonly?: boolean;
		/** Name used for form submission. */
		name?: string;
		/** Accessible label when no visible label is present. */
		ariaLabel?: string;
		/** Additional classes for the outer element. */
		class?: string;
		/** Additional classes for each item. */
		itemClass?: string;
		/** Additional classes for the radio control. */
		controlClass?: string;
		/** Additional classes for the label. */
		labelClass?: string;
		/** Additional classes for the description. */
		descriptionClass?: string;
		/** Renders one item. */
		item?: Snippet<[RadioGroupItem]>;
	};
</script>

<script lang="ts">
	import { RadioGroup as BitsRadioGroup } from 'bits-ui';
	import { cls } from '../../utils/index.js';

	const uid = $props.id();

	let {
		items,
		value = $bindable(''),
		onValueChange,
		orientation = 'vertical',
		loop,
		disabled,
		required,
		readonly,
		name,
		ariaLabel = 'Radio group',
		class: className,
		itemClass,
		controlClass,
		labelClass,
		descriptionClass,
		item: itemSnippet,
	}: Props = $props();

	function getItemId(index: number): string {
		return `${uid}-item-${index}`;
	}

	function getDescriptionId(index: number): string {
		return `${getItemId(index)}-description`;
	}

	const isHorizontal = $derived(orientation === 'horizontal');
</script>

<BitsRadioGroup.Root
	bind:value
	{onValueChange}
	{orientation}
	{loop}
	{disabled}
	{required}
	{readonly}
	{name}
	aria-label={ariaLabel}
	data-slot="radio-group"
	class={cls(
		'grid gap-2.5',
		isHorizontal && 'grid-cols-[repeat(auto-fit,minmax(12rem,1fr))] gap-3',
		className,
	)}
>
	{#each items as item, index (item.value)}
		<div data-slot="radio-group-item" class={cls('flex items-start gap-2.5', itemClass)}>
			<BitsRadioGroup.Item
				id={getItemId(index)}
				value={item.value}
				disabled={item.disabled}
				aria-describedby={item.description ? getDescriptionId(index) : undefined}
				data-slot="radio-group-control"
				class={cls(
					'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border border-input bg-background text-primary-foreground shadow-xs transition-[color,box-shadow,background-color] duration-150 ease-out motion-reduce:transition-none',
					'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-hidden',
					'disabled:cursor-not-allowed disabled:opacity-50',
					'data-[state=checked]:border-primary data-[state=checked]:bg-primary',
					controlClass,
				)}
			>
				{#snippet children({ checked })}
					{#if checked}
						<span class="size-2 rounded-full bg-primary-foreground"></span>
					{/if}
				{/snippet}
			</BitsRadioGroup.Item>

			<div class="flex min-w-0 flex-col gap-0.5">
				<label
					for={getItemId(index)}
					class={cls(
						'inline-flex items-center gap-1.5 text-sm leading-tight font-medium',
						item.disabled && 'cursor-not-allowed opacity-50',
						labelClass,
					)}
				>
					{#if itemSnippet}
						{@render itemSnippet(item)}
					{:else}
						{#if item.icon}
							{@const Icon = item.icon}
							<Icon class="size-4 text-muted-foreground" />
						{/if}
						{item.label}
					{/if}
				</label>
				{#if item.description}
					<span
						id={getDescriptionId(index)}
						class={cls('text-xs text-muted-foreground', descriptionClass)}
					>
						{item.description}
					</span>
				{/if}
			</div>
		</div>
	{/each}
</BitsRadioGroup.Root>
