import type { DateInput } from '../../utils/format.js';
import type { AttachmentItem } from '../attachment/types.js';

export type ChatRole = 'user' | 'assistant' | 'system' | 'tool';

export type ChatMessageStatus = 'sending' | 'streaming' | 'complete' | 'error';

export type ChatMessageData = {
	/** Stable message identifier. */
	id: string;
	/** Semantic role of the content. */
	role: ChatRole;
	/** Body content. */
	content: string;
	/** Display name for the message author. */
	name?: string;
	/** Image source for the avatar. */
	avatarSrc?: string;
	/** Fallback initials when no image is available. */
	initials?: string;
	/** Point in time shown by the component. */
	timestamp?: DateInput;
	/** Current status. */
	status?: ChatMessageStatus;
};

export type ChatSource = {
	/** Visible label. */
	label: string;
	/** Destination URL. */
	href?: string;
	/** Supporting description. */
	description?: string;
};

export type ChatAttachment = AttachmentItem;
