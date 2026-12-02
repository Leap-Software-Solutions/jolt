<script lang="ts" module>
	import type { Component, Snippet } from 'svelte';

	export type AccordionItem = {
		/** Stable value identifying the section. */
		value: string;
		/** Visible trigger title. */
		title: string;
		/** Default body content. */
		content?: string;
		/** Icon rendered before the title. */
		icon?: Component<{ class?: string }>;
		/** Disables this section. */
		disabled?: boolean;
	};

	export type AccordionType = 'single' | 'multiple';
	export type AccordionOrientation = 'horizontal' | 'vertical';
	export type AccordionHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

	export type Props = {
		/** Items rendered by the component. */
		items: AccordionItem[];
		/** Selection type. */
		type?: AccordionType;
		/** Current value. */
		value?: string | string[];
		/** Called after the value changes. */
		onValueChange?: (value: string | string[]) => void;
		/** Layout direction. */
		orientation?: AccordionOrientation;
		/** Heading level used for accordion trigger labels. */
		headingLevel?: AccordionHeadingLevel;
		/** Whether keyboard navigation wraps. */
		loop?: boolean;
		/** Disables the control. */
		disabled?: boolean;
		/** Additional classes for the outer element. */
		class?: string;
		/** Additional classes for each item. */
		itemClass?: string;
		/** Additional classes for the trigger. */
		triggerClass?: string;
		/** Additional classes for the content region. */
		contentClass?: string;
		/** Trigger renderer. */
		trigger?: Snippet<[AccordionItem]>;
		/** Renders custom body content for each item. */
		content?: Snippet<[AccordionItem]>;
	};
</script>

<script lang="ts">
	import { ChevronDownIcon } from '@lucide/svelte';
	import { Accordion as BitsAccordion } from 'bits-ui';
	import { cls } from '../../utils/index.js';

	let {
		items,
		type = 'single',
		value = $bindable(),
		onValueChange,
		orientation = 'vertical',
		headingLevel = 3,
		loop,
		disabled,
		class: className,
		itemClass,
		triggerClass,
		contentClass,
		trigger: triggerSnippet,
		content: contentSnippet,
	}: Props = $props();

	const singleValue = $derived(typeof value === 'string' ? value : '');
	const multipleValue = $derived(Array.isArray(value) ? value : []);

	function handleSingleValueChange(next: string): void {
		value = next;
		onValueChange?.(next);
	}

	function handleMultipleValueChange(next: string[]): void {
		value = next;
		onValueChange?.(next);
	}
</script>

{#snippet renderItem(item: AccordionItem)}
	<BitsAccordion.Item
		value={item.value}
		disabled={item.disabled}
		data-slot="accordion-item"
		class={cls('border-b last:border-b-0', itemClass)}
	>
		<BitsAccordion.Header level={headingLevel} class="flex">
			<BitsAccordion.Trigger
				data-slot="accordion-trigger"
				class={cls(
					'group flex flex-1 items-center justify-between gap-3 rounded-md px-3 py-3 text-left text-sm font-medium transition-colors outline-none hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50',
					triggerClass,
				)}
			>
				{#if triggerSnippet}
					{@render triggerSnippet(item)}
				{:else}
					<span class="flex min-w-0 items-center gap-2">
						{#if item.icon}
							{@const Icon = item.icon}
							<Icon class="size-4 shrink-0 text-muted-foreground" />
						{/if}
						<span>{item.title}</span>
					</span>
					<ChevronDownIcon
						class="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none"
					/>
				{/if}
			</BitsAccordion.Trigger>
		</BitsAccordion.Header>

		<BitsAccordion.Content
			data-slot="accordion-content"
			class={cls(
				'overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down',
				contentClass,
			)}
		>
			<div class="px-3 pb-4 text-muted-foreground">
				{#if contentSnippet}
					{@render contentSnippet(item)}
				{:else}
					{item.content}
				{/if}
			</div>
		</BitsAccordion.Content>
	</BitsAccordion.Item>
{/snippet}

{#if type === 'multiple'}
	<BitsAccordion.Root
		type="multiple"
		value={multipleValue}
		onValueChange={handleMultipleValueChange}
		{orientation}
		{loop}
		{disabled}
		data-slot="accordion"
		class={cls('w-full', className)}
	>
		{#each items as item (item.value)}
			{@render renderItem(item)}
		{/each}
	</BitsAccordion.Root>
{:else}
	<BitsAccordion.Root
		type="single"
		value={singleValue}
		onValueChange={handleSingleValueChange}
		{orientation}
		{loop}
		{disabled}
		data-slot="accordion"
		class={cls('w-full', className)}
	>
		{#each items as item (item.value)}
			{@render renderItem(item)}
		{/each}
	</BitsAccordion.Root>
{/if}
