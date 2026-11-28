import type { Time } from '@internationalized/date';

export type TimePickerGranularity = 'hour' | 'minute' | 'second';

export type Props = {
	/** Current value. */
	value?: Time;
	/** Called after the value changes. */
	onValueChange?: (value: Time | undefined) => void;
	/** Minimum accepted value. */
	minValue?: Time;
	/** Maximum accepted value. */
	maxValue?: Time;
	/** Visible label. */
	label?: string;
	/** Accessible label when no visible label is present. */
	ariaLabel?: string;
	/** Helper text connected to the control. */
	hint?: string;
	/** Validation message or failure state. */
	error?: string;
	/** Disables the control. */
	disabled?: boolean;
	/** Whether the control is read-only. */
	readonly?: boolean;
	/** Marks the control as required for form submission. */
	required?: boolean;
	/** Name used for form submission. */
	name?: string;
	/** Locale used for formatting. */
	locale?: string;
	/** Whether the picker uses a 12- or 24-hour cycle. */
	hourCycle?: 12 | 24;
	/** Smallest time unit shown by the picker. */
	granularity?: TimePickerGranularity;
	/** Additional classes for the outer element. */
	class?: string;
	/** Additional classes for the input. */
	inputClass?: string;
	/** Additional classes for the label. */
	labelClass?: string;
	/** Additional classes for time segments. */
	segmentClass?: string;
};
