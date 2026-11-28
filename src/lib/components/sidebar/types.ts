import type { Component, Snippet } from 'svelte';

export type SidebarItem = {
	/** Visible label. */
	label: string;
	/** Destination URL. */
	href?: string;
	/** Icon rendered with the component. */
	icon?: Component<{ class?: string }>;
	/** Whether the item is active. */
	active?: boolean;
	/** Badge text shown beside the item. */
	badge?: string;
	/** Disables the control. */
	disabled?: boolean;
	/** Called when an item is selected. */
	onSelect?: () => void;
};

export type SidebarGroup = {
	/** Visible label. */
	label?: string;
	/** Items rendered by the component. */
	items: SidebarItem[];
};

export type SidebarSlotProps = {
	/** Whether the sidebar is collapsed. */
	collapsed: boolean;
};

export type Props = {
	/** Groups shown in the component. */
	groups: SidebarGroup[];
	/** Header content. */
	header?: Snippet<[SidebarSlotProps]>;
	/** Footer content. */
	footer?: Snippet<[SidebarSlotProps]>;
	/** Whether the sidebar is collapsed. */
	collapsed?: boolean;
	/** Additional classes for the outer element. */
	class?: string;
	/** Additional classes for each item. */
	itemClass?: string;
	/** Accessible label when no visible label is present. */
	ariaLabel?: string;
};
