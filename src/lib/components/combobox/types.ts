import type { Snippet } from 'svelte';

export type Props<T> = {
	/** Items rendered by the component. */
	items: T[];
	/** Current value. */
	value?: T;
	/** Maps an item to its stable key. */
	getKey: (item: T) => string;
	/** Maps an item to its visible label. */
	getLabel: (item: T) => string;
	/** Called after the value changes. */
	onValueChange?: (value: T | undefined) => void;
	/**
	 * Adds a create row when the query does not match an existing label.
	 */
	creatable?: boolean;
	/**
	 * Turns the current query into a value. Return `undefined` to reject creation.
	 */
	createItem?: (label: string) => T | undefined;
	/**
	 * Customises the create row label. Defaults to `Create “<query>”`.
	 */
	createLabel?: (query: string) => string;
	/**
	 * Called with the current input value after `debounceMs`. When omitted, the
	 * component filters `items` locally by `getLabel`.
	 */
	onSearch?: (query: string) => void;
	/** Delay before the remote search callback runs. */
	debounceMs?: number;
	/** Shows the loading state. */
	loading?: boolean;
	/** Placeholder shown before a value is entered. */
	placeholder?: string;
	/** Accessible label when no visible label is present. */
	ariaLabel?: string;
	/** Shows a clear button when a value is selected. */
	clearable?: boolean;
	/** Accessible label for the clear action. */
	clearLabel?: string;
	/** Accessible label for the trigger. */
	triggerLabel?: string;
	/** ID applied to the text input for label composition. */
	id?: string;
	/** IDs of helper text connected to the input through `aria-describedby`. */
	describedBy?: string;
	/** Applies invalid styling and exposes `aria-invalid` on the input. */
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
	/** Additional classes for the outer element. */
	class?: string;
	/** Additional classes for the input. */
	inputClass?: string;
	/** Additional classes for the trigger. */
	triggerClass?: string;
	/** Additional classes for the content region. */
	contentClass?: string;
	/** Additional classes for each item. */
	itemClass?: string;
	/** Renders one item. */
	item?: Snippet<[T]>;
	/** Rendered when there are no items to show. */
	empty?: Snippet;
};
