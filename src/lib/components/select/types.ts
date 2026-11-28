import type { Snippet } from 'svelte';

export type SelectItem<T> = {
	/** Value represented by the item. */
	value: T;
	/** Visible label. */
	label: string;
	/** Disables the control. */
	disabled?: boolean;
};

export type SelectAlign = 'start' | 'center' | 'end';
export type SelectSide = 'top' | 'right' | 'bottom' | 'left';

export type Props<T> = {
	/** Items rendered by the component. */
	items: SelectItem<T>[];
	/** Current value. */
	value?: T;
	/**
	 * Maps an item value to the string key used by bits-ui. Required for object values.
	 * Defaults to the index of the item in `items`.
	 */
	getKey?: (value: T) => string;
	/** Called after the value changes. */
	onValueChange?: (value: T | undefined) => void;
	/** Placeholder shown before a value is entered. */
	placeholder?: string;
	/** Accessible label when no visible label is present. */
	ariaLabel?: string;
	/** ID used for label and description composition. */
	id?: string;
	/** IDs of helper text connected through aria-describedby. */
	describedBy?: string;
	/** Applies the invalid state and exposes aria-invalid. */
	invalid?: boolean;
	/** Controls whether the surface is open. */
	open?: boolean;
	/** Called when the open state changes. */
	onOpenChange?: (open: boolean) => void;
	/** Disables the control. */
	disabled?: boolean;
	/** Marks the control as required for form submission. */
	required?: boolean;
	/** Name used for form submission. */
	name?: string;
	/** Preferred alignment against the trigger. */
	align?: SelectAlign;
	/** Preferred side of the trigger. */
	side?: SelectSide;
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
	/** Renders one item. */
	item?: Snippet<[SelectItem<T>]>;
	/** Renders the selected value. */
	selected?: Snippet<[SelectItem<T>]>;
	/** Rendered when there are no items to show. */
	empty?: Snippet;
};
