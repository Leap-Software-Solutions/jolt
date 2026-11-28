import type { MenuEntry, MenuIcon } from '../../types/menu.js';

export type MenubarSide = 'top' | 'right' | 'bottom' | 'left';
export type MenubarAlign = 'start' | 'center' | 'end';

export type MenubarMenu = {
	/** Value identifying the menu. */
	value: string;
	/** Visible label. */
	label: string;
	/** Items rendered by the component. */
	items: MenuEntry[];
	/** Icon rendered with the component. */
	icon?: MenuIcon;
	/** Disables the control. */
	disabled?: boolean;
};

export type Props = {
	/** Menus shown in the menu bar. */
	menus: MenubarMenu[];
	/** Value identifying the menu. */
	value?: string;
	/** Called after the value changes. */
	onValueChange?: (value: string) => void;
	/** Whether keyboard navigation wraps. */
	loop?: boolean;
	/** Layout direction. */
	dir?: 'ltr' | 'rtl';
	/** Accessible label when no visible label is present. */
	ariaLabel?: string;
	/** Preferred side of the trigger. */
	side?: MenubarSide;
	/** Preferred alignment against the trigger. */
	align?: MenubarAlign;
	/** Offset from the trigger. */
	sideOffset?: number;
	/** Additional classes for the outer element. */
	class?: string;
	/** Additional classes for the trigger. */
	triggerClass?: string;
	/** Additional classes for the content region. */
	contentClass?: string;
	/** Additional classes for each item. */
	itemClass?: string;
	/** Additional classes for submenu content. */
	subContentClass?: string;
};
