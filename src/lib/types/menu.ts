import type { Component } from 'svelte';

export type MenuIcon = Component<{ class?: string }>;

export type MenuItem = {
	/** Discriminant for regular actions. May be omitted. */
	type?: 'item';
	/** Visible action label. */
	label: string;
	/** Icon rendered before the label. */
	icon?: MenuIcon;
	/** Shortcut hint displayed after the label. */
	shortcut?: string;
	/** Disables the action. */
	disabled?: boolean;
	/** Visual treatment for regular or destructive actions. */
	variant?: 'default' | 'destructive';
	/** Called when the action is selected. */
	onSelect?: (event: Event) => void;
	/** Whether selection closes the menu. */
	closeOnSelect?: boolean;
};

export type MenuSeparator = {
	/** Discriminant for a visual separator. */
	type: 'separator';
};

export type MenuGroup = {
	/** Discriminant for a labelled group. */
	type: 'group';
	/** Optional group label. */
	label?: string;
	/** Entries contained in the group. */
	items: MenuEntry[];
};

export type MenuSubmenu = {
	/** Discriminant for nested content. */
	type: 'submenu';
	/** Visible submenu trigger label. */
	label: string;
	/** Icon rendered before the label. */
	icon?: MenuIcon;
	/** Disables the submenu trigger. */
	disabled?: boolean;
	/** Entries contained in the submenu. */
	items: MenuEntry[];
};

export type MenuCheckbox = {
	/** Discriminant for checkbox entries. */
	type: 'checkbox';
	/** Visible checkbox label. */
	label: string;
	/** Whether the checkbox is checked. */
	checked?: boolean;
	/** Disables the checkbox entry. */
	disabled?: boolean;
	/** Whether selection closes the menu. */
	closeOnSelect?: boolean;
	/** Called when the checked state changes. */
	onCheckedChange?: (checked: boolean) => void;
};

export type MenuRadioItem = {
	/** Value identifying this radio option. */
	value: string;
	/** Visible option label. */
	label: string;
	/** Disables this radio option. */
	disabled?: boolean;
	/** Whether selection closes the menu. */
	closeOnSelect?: boolean;
};

export type MenuRadio = {
	/** Discriminant for a radio group. */
	type: 'radio';
	/** Optional radio group label. */
	label?: string;
	/** Currently selected radio value. */
	value?: string;
	/** Called when the selected value changes. */
	onValueChange?: (value: string) => void;
	/** Radio options in the group. */
	items: MenuRadioItem[];
};

export type MenuEntry =
	MenuItem | MenuSeparator | MenuGroup | MenuSubmenu | MenuCheckbox | MenuRadio;
