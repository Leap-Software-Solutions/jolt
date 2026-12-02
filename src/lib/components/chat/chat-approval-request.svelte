<script lang="ts" module>
	import type { DateInput } from '../../utils/format.js';
	import type { ApprovalBarProps } from '../approval-bar/index.js';

	export type Props = Omit<ApprovalBarProps, 'class'> & {
		/** Display name for the requesting assistant. */
		name?: string;
		/** Image source for the assistant avatar. */
		avatarSrc?: string;
		/** Fallback initials for the assistant avatar. */
		initials?: string;
		/** Point in time shown beside the request. */
		timestamp?: DateInput;
		/** Accessible label for the approval request message. */
		ariaLabel?: string;
		/** Additional classes for the outer element. */
		class?: string;
	};
</script>

<script lang="ts">
	import { ApprovalBar } from '../approval-bar/index.js';
	import ChatMessage from './chat-message.svelte';

	let {
		name,
		avatarSrc,
		initials,
		timestamp,
		ariaLabel,
		class: className,
		...approvalProps
	}: Props = $props();

	const messageLabel = $derived(ariaLabel ?? `${name ?? 'Assistant'} approval request`);
</script>

<div data-slot="chat-approval-request" class={className}>
	<ChatMessage
		role="assistant"
		{name}
		{avatarSrc}
		{initials}
		{timestamp}
		ariaLabel={messageLabel}
		bubbleClass="contents"
	>
		<ApprovalBar {...approvalProps} />
	</ChatMessage>
</div>
