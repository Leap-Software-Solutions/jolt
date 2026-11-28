import type { AvatarSize, AvatarStatus } from '../avatar/index.js';

export type UserChipSize = AvatarSize;

export type Props = {
	/** Display name of the person. */
	name: string;
	/** Image source for the avatar. */
	avatarSrc?: string;
	/** Fallback initials when no image is available. */
	initials?: string;
	/** Current status. */
	status?: AvatarStatus;
	/** Accessible label for the status. */
	statusLabel?: string;
	/** Supporting metadata. */
	meta?: string;
	/** Visual size. */
	size?: UserChipSize;
	/** Called when an item is removed. */
	onRemove?: () => void;
	/** Accessible label for the remove action. */
	removeLabel?: string;
	/** Additional classes for the outer element. */
	class?: string;
};
