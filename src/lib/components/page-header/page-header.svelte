<script lang="ts" module>
	import type { Snippet } from 'svelte';

	export type Props = {
		/** Title shown in the header. */
		title?: string;
		/** Replaces the title content. Takes precedence over title and editableTitle. */
		titleSnippet?: Snippet;
		/** Makes the title editable in place with InlineEdit. */
		editableTitle?: boolean;
		/** Called after an editable title changes. */
		onTitleChange?: (title: string) => void;
		/** Supporting description. */
		description?: string;
		/** Breadcrumb rendered above the title. */
		breadcrumb?: Snippet;
		/** Custom action content. */
		actions?: Snippet;
		/** Additional classes for the outer element. */
		class?: string;
	};
</script>

<script lang="ts">
	import { cls } from '../../utils/index.js';
	import { InlineEdit } from '../inline-edit/index.js';

	let {
		title = $bindable(''),
		titleSnippet,
		editableTitle = false,
		onTitleChange,
		description,
		breadcrumb,
		actions,
		class: className,
	}: Props = $props();

	const titleClasses = 'text-2xl leading-tight font-semibold tracking-tight';
</script>

<header data-slot="page-header" class={cls('flex w-full flex-col gap-4', className)}>
	{#if breadcrumb}
		<div class="min-w-0">
			{@render breadcrumb()}
		</div>
	{/if}

	<div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
		<div class="grid min-w-0 flex-1 gap-2.5">
			<!-- Match the text offset inside the editable title field. -->
			<h1 class={cls(titleClasses, !editableTitle && !titleSnippet && '-mb-0.75 pt-0.75')}>
				{#if titleSnippet}
					{@render titleSnippet()}
				{:else if editableTitle}
					<!-- Outdent the horizontal padding and shift the field down to align with the action row. -->
					<InlineEdit
						bind:value={title}
						placeholder="Add a page title"
						ariaLabel="Page title"
						editLabel="Edit title"
						class="min-w-0"
						displayClass="-mx-2.25 -mb-1.5 w-[calc(100%+--spacing(4.5))] px-2 py-0.5 pe-2 text-2xl leading-[30px] font-semibold tracking-tight"
						inputClass="-mx-2.25 -mb-1.5 h-9 w-[calc(100%+--spacing(4.5))] px-2 py-0.5 pe-20 text-2xl leading-[30px] font-semibold tracking-tight"
						onValueChange={onTitleChange}
					/>
				{:else}
					{title}
				{/if}
			</h1>
			{#if description}
				<p class="max-w-2xl text-sm text-muted-foreground">
					{description}
				</p>
			{/if}
		</div>

		{#if actions}
			<div class="flex shrink-0 flex-wrap items-center gap-2">
				{@render actions()}
			</div>
		{/if}
	</div>
</header>
