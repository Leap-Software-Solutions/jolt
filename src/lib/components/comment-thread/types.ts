import type { DateInput } from '../../utils/format.js';

export type CommentThreadAuthor = {
	/** Display name of the author. */
	name: string;
	/** Image source for the avatar. */
	avatarSrc?: string;
	/** Fallback initials when no image is available. */
	initials?: string;
};

export type CommentThreadComment = {
	/** Stable comment identifier. */
	id: string;
	/** Author of the comment. */
	author: CommentThreadAuthor;
	/** Comment body rendered as Markdown. */
	body: string;
	/** Point in time shown by the component. */
	timestamp?: DateInput;
};

export type Props = {
	/** Comments shown in the thread. */
	comments: CommentThreadComment[];
	/** Whether the thread is resolved. */
	resolved?: boolean;
	/** Current reply draft. */
	draft?: string;
	/** ID of the comment to highlight. */
	highlightedCommentId?: string;
	/** Accessible label when no visible label is present. */
	ariaLabel?: string;
	/** Badge label when the thread is resolved. */
	resolvedLabel?: string;
	/** Badge label when the thread is open. */
	openLabel?: string;
	/** Button label for resolving the thread. */
	resolveLabel?: string;
	/** Button label for reopening the thread. */
	reopenLabel?: string;
	/** Button label for quoting a comment. */
	quoteLabel?: string;
	/** Button label for submitting a reply. */
	replyLabel?: string;
	/** Placeholder shown before a value is entered. */
	placeholder?: string;
	/** Accessible label for the reply textarea. */
	composerLabel?: string;
	/** Called when a comment is quoted. */
	onQuote?: (comment: CommentThreadComment) => void;
	/** Called when the reply is submitted. */
	onSubmit?: (draft: string) => void;
	/** Called when the resolved state changes. */
	onResolvedChange?: (resolved: boolean) => void;
	/** Additional classes for the outer element. */
	class?: string;
};
