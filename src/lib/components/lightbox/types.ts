import type { Snippet } from 'svelte';

export type LightboxTriggerProps = Record<string, unknown>;

export type LightboxImage = {
	/** Discriminant for the item variant. */
	kind: 'image';
	/** Image source. */
	src: string;
	/** Alternative text for the image. */
	alt: string;
	/** Caption for the image. */
	caption?: string;
	/** URL used for the download action. */
	downloadUrl?: string;
};

export type LightboxTextFormat = 'markdown' | 'text';

export type LightboxText = {
	/** Discriminant for the item variant. */
	kind: 'text';
	/** Title shown in the header. */
	title: string;
	/** Body content. */
	content: string;
	/** Text rendering format. */
	format: LightboxTextFormat;
	/** URL used for the download action. */
	downloadUrl?: string;
};

export type LightboxCode = {
	/** Discriminant for the item variant. */
	kind: 'code';
	/** Title shown in the header. */
	title: string;
	/** Body content. */
	content: string;
	/** Language used for syntax highlighting. */
	language: string;
	/** URL used for the download action. */
	downloadUrl?: string;
};

export type LightboxFile = {
	/** Discriminant for the item variant. */
	kind: 'file';
	/** File name. */
	name: string;
	/** MIME type of the file. */
	mimeType?: string;
	/** URL used for the download action. */
	downloadUrl?: string;
};

export type LightboxItem = LightboxImage | LightboxText | LightboxCode | LightboxFile;

export type Props = {
	/** Items rendered by the component. */
	items: LightboxItem[];
	/** Controls whether the surface is open. */
	open?: boolean;
	/** Index of the active item. */
	index?: number;
	/** Accessible label when no visible label is present. */
	ariaLabel?: string;
	/** Trigger renderer. */
	trigger?: Snippet<[LightboxTriggerProps]>;
	/** Called when the open state changes. */
	onOpenChange?: (open: boolean) => void;
	/** Called when the active index changes. */
	onIndexChange?: (index: number) => void;
	/** Additional classes for the outer element. */
	class?: string;
};
