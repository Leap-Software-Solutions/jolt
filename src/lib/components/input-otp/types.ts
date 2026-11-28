export type Props = {
	/** Current value. */
	value?: string;
	/** Number of numeric slots. Defaults to six. */
	length?: number;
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
	/** Called after the value changes. */
	onValueChange?: (value: string) => void;
	/** Called when the input is complete. */
	onComplete?: (value: string) => void;
	/** Additional classes for the outer element. */
	class?: string;
	/** Additional classes for each input slot. */
	slotClass?: string;
};
