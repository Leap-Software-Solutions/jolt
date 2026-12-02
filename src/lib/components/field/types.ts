import type { Snippet } from 'svelte';
import type { SelectItem } from '../select/types.js';

/** Native input types supported by TextField. */
export type TextFieldType = 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number';

export type TextFieldProps = {
	/** Visible label. */
	label?: string;
	/** Helper text connected to the control. */
	hint?: string;
	/** Validation message or failure state. */
	error?: string;
	/** Current value. */
	value?: string | number;
	/** Native input type. */
	type?: TextFieldType;
	/** Placeholder shown before a value is entered. */
	placeholder?: string;
	/** Name used for form submission. */
	name?: string;
	/** Disables the control. */
	disabled?: boolean;
	/** Marks the control as required for form submission. */
	required?: boolean;
	/** Whether the control is read-only. */
	readonly?: boolean;
	/** Browser autocomplete hint. */
	autocomplete?: string;
	/** Maximum number of characters. */
	maxlength?: number;
	/** Accessible label when no visible label is present. */
	ariaLabel?: string;
	/** Additional classes for the outer element. */
	class?: string;
	/** Additional classes for the input. */
	inputClass?: string;
};

export type TextareaFieldProps = {
	/** Visible label. */
	label?: string;
	/** Helper text connected to the control. */
	hint?: string;
	/** Validation message or failure state. */
	error?: string;
	/** Current value. */
	value?: string;
	/** Placeholder shown before a value is entered. */
	placeholder?: string;
	/** Name used for form submission. */
	name?: string;
	/** Number of visible text rows. */
	rows?: number;
	/** Disables the control. */
	disabled?: boolean;
	/** Marks the control as required for form submission. */
	required?: boolean;
	/** Whether the control is read-only. */
	readonly?: boolean;
	/** Maximum number of characters. */
	maxlength?: number;
	/** Accessible label when no visible label is present. */
	ariaLabel?: string;
	/** Additional classes for the outer element. */
	class?: string;
	/** Additional classes for the textarea. */
	textareaClass?: string;
};

export type CheckboxFieldProps = {
	/** Visible label. */
	label: string;
	/** Supporting description. */
	description?: string;
	/** Validation message or failure state. */
	error?: string;
	/** Whether the control is checked. */
	checked?: boolean;
	/** Whether the checkbox is in an indeterminate state. */
	indeterminate?: boolean;
	/** Disables the control. */
	disabled?: boolean;
	/** Marks the control as required for form submission. */
	required?: boolean;
	/** Name used for form submission. */
	name?: string;
	/** Current value. */
	value?: string;
	/** Additional classes for the outer element. */
	class?: string;
	/** Additional classes for the label. */
	labelClass?: string;
	/** Additional classes for the description. */
	descriptionClass?: string;
	/** Additional classes for the error message. */
	errorClass?: string;
	/** Called when the checked state changes. */
	onCheckedChange?: (checked: boolean) => void;
	/** Called when the indeterminate state changes. */
	onIndeterminateChange?: (indeterminate: boolean) => void;
};

export type SelectFieldProps<T> = {
	/** Visible label. */
	label?: string;
	/** Helper text connected to the control. */
	hint?: string;
	/** Validation message or failure state. */
	error?: string;
	/** Items rendered by the component. */
	items: SelectItem<T>[];
	/** Current value. */
	value?: T;
	/** Maps an item to its stable key. */
	getKey?: (value: T) => string;
	/** Called after the value changes. */
	onValueChange?: (value: T | undefined) => void;
	/** Placeholder shown before a value is entered. */
	placeholder?: string;
	/** Accessible label when no visible label is present. */
	ariaLabel?: string;
	/** Disables the control. */
	disabled?: boolean;
	/** Marks the control as required for form submission. */
	required?: boolean;
	/** Name used for form submission. */
	name?: string;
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
