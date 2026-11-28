import type { Snippet } from 'svelte';
import type { DateInput } from '../../utils/format.js';

export type TimelineTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export type TimelineActor = {
	/** Display name of the actor. */
	name: string;
	/** Image source for the avatar. */
	avatarSrc?: string;
	/** Fallback initials when no image is available. */
	initials?: string;
};

export type TimelineEvent = {
	/** Stable event identifier. */
	id: string;
	/** Title shown in the header. */
	title: string;
	/** Supporting description. */
	description?: string;
	/** Point in time shown by the component. */
	timestamp?: DateInput;
	/** Actor associated with the event. */
	actor?: TimelineActor;
	/** Semantic tone. */
	tone?: TimelineTone;
	/** Renders the event as a link. Takes precedence over `onActivate`. */
	href?: string;
	/** Renders the event as a button. */
	onActivate?: (event: TimelineEvent) => void;
};

export type TimelineGroup = {
	/** Stable group identifier. */
	id: string;
	/** Visible label. */
	label?: string;
	/** Events in the group. */
	events: TimelineEvent[];
};

export type Props = {
	/** Groups shown in the component. */
	groups: TimelineGroup[];
	/** Accessible label when no visible label is present. */
	ariaLabel?: string;
	/** Replaces the default actor avatar or tone marker. */
	marker?: Snippet<[TimelineEvent]>;
	/** Additional classes for the outer element. */
	class?: string;
};
