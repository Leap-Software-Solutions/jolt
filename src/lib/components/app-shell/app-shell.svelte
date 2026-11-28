<script lang="ts" module>
	import type { Snippet } from 'svelte';

	export type Props = {
		/** Sidebar rendered next to the content. */
		sidebar?: Snippet;
		/** Header content. */
		header?: Snippet;
		/** Main content. */
		children?: Snippet;
		/** Additional classes for the outer element. */
		class?: string;
		/** Additional classes for the sidebar. */
		sidebarClass?: string;
		/** Additional classes for the header. */
		headerClass?: string;
		/** Additional classes for the content region. */
		contentClass?: string;
	};
</script>

<script lang="ts">
	import { cls } from '../../utils/index.js';

	let {
		sidebar,
		header,
		children,
		class: className,
		sidebarClass,
		headerClass,
		contentClass,
	}: Props = $props();
</script>

<div
	data-slot="app-shell"
	class={cls('flex h-svh w-full overflow-hidden bg-background', className)}
>
	{#if sidebar}
		<div data-slot="app-shell-sidebar" class={cls('shrink-0', sidebarClass)}>
			{@render sidebar()}
		</div>
	{/if}

	<div class="flex min-w-0 flex-1 flex-col">
		{#if header}
			<header
				data-slot="app-shell-header"
				class={cls('shrink-0 border-b bg-background', headerClass)}
			>
				{@render header()}
			</header>
		{/if}

		<main data-slot="app-shell-content" class={cls('min-h-0 flex-1 overflow-y-auto', contentClass)}>
			{@render children?.()}
		</main>
	</div>
</div>
