import type { Component, Snippet } from 'svelte';

export type NavigationMenuIcon = Component<{ class?: string }>;

export type NavigationMenuLinkItem = {
	/** Value identifying the item. */
	value: string;
	/** Visible label. */
	label: string;
	/** Destination URL. */
	href: string;
	/** Panel content; links use `never`. */
	content?: never;
	/** Icon rendered with the component. */
	icon?: NavigationMenuIcon;
	/** Whether the item is active. */
	active?: boolean;
	/** Disables the control. */
	disabled?: boolean;
	/** Called when an item is selected. */
	onSelect?: (event: Event) => void;
};

export type NavigationMenuPanelItem = {
	/** Value identifying the item. */
	value: string;
	/** Visible label. */
	label: string;
	/** Panel content; links use `never`. */
	content: Snippet<[NavigationMenuPanelItem]>;
	/** Destination URL. */
	href?: never;
	/** Icon rendered with the component. */
	icon?: NavigationMenuIcon;
	/** Disables the control. */
	disabled?: boolean;
};

export type NavigationMenuItem = NavigationMenuLinkItem | NavigationMenuPanelItem;

export type Props = {
	/** Items rendered by the component. */
	items: NavigationMenuItem[];
	/** Value identifying the item. */
	value?: string;
	/** Called after the value changes. */
	onValueChange?: (value: string) => void;
	/** Trigger renderer. */
	trigger?: Snippet<[NavigationMenuPanelItem]>;
	/** Accessible label when no visible label is present. */
	ariaLabel?: string;
	/** Layout direction. */
	orientation?: 'horizontal' | 'vertical';
	/** Delay before opening a panel. */
	delayDuration?: number;
	/** Delay skipped between adjacent panels. */
	skipDelayDuration?: number;
	/** Additional classes for the outer element. */
	class?: string;
	/** Additional classes for the list. */
	listClass?: string;
	/** Additional classes for each item. */
	itemClass?: string;
	/** Additional classes for the trigger. */
	triggerClass?: string;
	/** Additional classes for the content region. */
	contentClass?: string;
	/** Additional classes for links. */
	linkClass?: string;
	/** Additional classes for the viewport. */
	viewportClass?: string;
};
