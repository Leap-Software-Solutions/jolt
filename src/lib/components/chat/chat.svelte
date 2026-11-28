<script lang="ts" module>
	import type { Snippet } from 'svelte';
	import type { ChatFeedback } from './chat-actions.svelte';
	import type { ChatMessageData } from './types.js';

	export type Props = {
		/** Messages shown in the conversation. */
		messages: ChatMessageData[];
		/** Current value. */
		value?: string;
		/** Placeholder shown before a value is entered. */
		placeholder?: string;
		/** Accessible label for the composer input. */
		inputLabel?: string;
		/** Shows the loading state. */
		loading?: boolean;
		/** Disables the control. */
		disabled?: boolean;
		/** Rendered when there are no items to show. */
		empty?: Snippet;
		/** Renders one message. */
		message?: Snippet<[ChatMessageData]>;
		/** Renders controls beside the composer. */
		toolbar?: Snippet;
		/** Called with the submitted text and attachments. */
		onSend?: (value: string) => void;
		/** Called when generation is stopped. */
		onStop?: () => void;
		/** Called when files are added. */
		onFiles?: (files: File[]) => void;
		/** Called after a value is copied. */
		onCopy?: (message: ChatMessageData) => void;
		/** Called when the response is regenerated. */
		onRegenerate?: (message: ChatMessageData) => void;
		/** Called when feedback is submitted. */
		onFeedback?: (message: ChatMessageData, feedback: ChatFeedback) => void;
		/** Accessible label when no visible label is present. */
		ariaLabel?: string;
		/** Additional classes for the outer element. */
		class?: string;
		/** Additional classes for the viewport. */
		viewportClass?: string;
		/** Additional classes for the content region. */
		contentClass?: string;
	};
</script>

<script lang="ts">
	import { cls } from '../../utils/index.js';
	import ChatActions from './chat-actions.svelte';
	import ChatComposer from './chat-composer.svelte';
	import ChatMarkdown from './chat-markdown.svelte';
	import ChatMessage from './chat-message.svelte';
	import ChatViewport from './chat-viewport.svelte';

	let {
		messages,
		value = $bindable(''),
		placeholder,
		inputLabel,
		loading,
		disabled,
		empty,
		message: messageSnippet,
		onSend,
		onStop,
		onFiles,
		onCopy,
		onRegenerate,
		onFeedback,
		toolbar,
		ariaLabel = 'Conversation',
		class: className,
		viewportClass,
		contentClass,
	}: Props = $props();
</script>

<div data-slot="chat" class={cls('flex h-full min-h-0 flex-col gap-3', className)}>
	<ChatViewport {ariaLabel} class={cls('flex-1', viewportClass)}>
		{#if messages.length === 0 && empty}
			<div class="flex min-h-full items-center justify-center p-6">
				{@render empty()}
			</div>
		{:else}
			<div class={cls('grid gap-4 p-4', contentClass)}>
				{#each messages as chatMessage (chatMessage.id)}
					<ChatMessage
						role={chatMessage.role}
						name={chatMessage.name}
						avatarSrc={chatMessage.avatarSrc}
						initials={chatMessage.initials}
						timestamp={chatMessage.timestamp}
						status={chatMessage.status}
					>
						{#if messageSnippet}
							{@render messageSnippet(chatMessage)}
						{:else}
							<ChatMarkdown content={chatMessage.content} />
						{/if}

						{#snippet actions()}
							<ChatActions
								content={chatMessage.content}
								feedback={null}
								onCopy={onCopy ? () => onCopy(chatMessage) : undefined}
								onRegenerate={chatMessage.role === 'assistant' && onRegenerate
									? () => onRegenerate(chatMessage)
									: undefined}
								onFeedback={onFeedback
									? (feedback) => onFeedback(chatMessage, feedback)
									: undefined}
							/>
						{/snippet}
					</ChatMessage>
				{/each}
			</div>
		{/if}
	</ChatViewport>

	<ChatComposer
		bind:value
		{placeholder}
		{inputLabel}
		{loading}
		{disabled}
		{onSend}
		{onStop}
		{onFiles}
		{toolbar}
	/>
</div>
