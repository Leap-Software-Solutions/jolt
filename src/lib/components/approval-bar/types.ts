import type { Snippet } from 'svelte';

export type ApprovalBarStatus = 'pending' | 'approved' | 'rejected';

export type ApprovalEffectTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export type ApprovalEffect = {
	/** Visible label. */
	label: string;
	/** Semantic tone. */
	tone?: ApprovalEffectTone;
};

export type ApprovalActionContext = {
	/** Whether the actions are locked. */
	locked: boolean;
	/** IDs of helper text connected through aria-describedby. */
	describedBy: string | undefined;
};

export type Props = {
	/** Current status. */
	status?: ApprovalBarStatus;
	/** Outbound effect that needs a decision. */
	effect?: ApprovalEffect;
	/** Title shown in the header. */
	title?: string;
	/** Supporting description. */
	description?: string;
	/** Main content. */
	children?: Snippet;
	/** Custom action content. */
	actions?: Snippet<[ApprovalActionContext]>;
	/** Whether the actions are locked. */
	locked?: boolean;
	/** Reason the actions are locked. */
	lockReason?: string;
	/** Label for the approve action. */
	approveLabel?: string;
	/** Label for the reject action. */
	rejectLabel?: string;
	/** Accessible label for the action group. */
	actionGroupLabel?: string;
	/** Called when the action is approved. */
	onApprove?: () => void;
	/** Called when the action is rejected. */
	onReject?: () => void;
	/** Additional classes for the outer element. */
	class?: string;
};
