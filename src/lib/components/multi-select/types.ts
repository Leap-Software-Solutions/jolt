import type { Snippet } from 'svelte';

export type Props<T> = {
	/** Items rendered by the component. */
	items: T[];
	/** Currently selected values. */
	values?: T[];
	/** Maps an item to its stable key. */
	getKey: (item: T) => string;
	/** Maps an item to its visible label. */
	getLabel: (item: T) => string;
	/** Called after the selected values change. */
	onValuesChange?: (values: T[]) => void;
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
	/** Accessible label for the trigger. */
	triggerLabel?: string;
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
	/** Name submitted with the form. */
	name?: string;
	/** Marks the control required for form submission. */
	required?: boolean;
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
	/** Additional classes for chips. */
	chipClass?: string;
	/** Renders one item. */
	item?: Snippet<[T]>;
	/** Rendered when there are no items to show. */
	empty?: Snippet;
};
