export type TagsInputInvalidReason = 'invalid' | 'duplicate' | 'limit';

export type Props = {
	/** Current value. */
	value?: string[];
	/** Called after the value changes. */
	onValueChange?: (value: string[]) => void;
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
	/** Disables the control. */
	disabled?: boolean;
	/** Name submitted with the form. */
	name?: string;
	/** Marks the input required for form submission. */
	required?: boolean;
	/** Maximum number of tags. */
	maxTags?: number;
	/** Validates a candidate value. */
	validate?: (value: string) => boolean;
	/** Normalises a candidate value. */
	normalize?: (value: string) => string;
	/** Characters that commit the current value. */
	separators?: string[];
	/** Whether leaving the field commits the draft. */
	commitOnBlur?: boolean;
	/** Whether duplicate tags are allowed. */
	allowDuplicates?: boolean;
	/** Called when a value is rejected. */
	onInvalid?: (value: string, reason: TagsInputInvalidReason) => void;
	/** Additional classes for the outer element. */
	class?: string;
	/** Additional classes for the input. */
	inputClass?: string;
	/** Additional classes for chips. */
	chipClass?: string;
};
