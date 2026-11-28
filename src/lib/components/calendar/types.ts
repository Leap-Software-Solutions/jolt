import type { DateValue } from '@internationalized/date';

export type CalendarType = 'single' | 'multiple' | 'range';
export type CalendarWeekStartsOn = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export type CalendarRange = {
	/** Start of the selected range. */
	start: DateValue | undefined;
	/** End of the selected range. */
	end: DateValue | undefined;
};
export type CalendarValue = DateValue | DateValue[] | CalendarRange;

export type Props = {
	/** Selection type. */
	type?: CalendarType;
	/** Current value. */
	value?: CalendarValue;
	/** Called after the value changes. */
	onValueChange?: (value: CalendarValue | undefined) => void;
	/** Minimum accepted value. */
	minValue?: DateValue;
	/** Maximum accepted value. */
	maxValue?: DateValue;
	/** Minimum number of selected days. */
	minDays?: number;
	/** Maximum number of selected days. */
	maxDays?: number;
	/** Disables the control. */
	disabled?: boolean;
	/** Whether the control is read-only. */
	readonly?: boolean;
	/** Number of months shown at once. */
	numberOfMonths?: number;
	/** Whether month navigation changes by a page. */
	pagedNavigation?: boolean;
	/** Whether the calendar always renders six weeks. */
	fixedWeeks?: boolean;
	/** Whether days outside the month are disabled. */
	disableDaysOutsideMonth?: boolean;
	/** First day of the week. */
	weekStartsOn?: CalendarWeekStartsOn;
	/** Formatting for weekday labels. */
	weekdayFormat?: Intl.DateTimeFormatOptions['weekday'];
	/** Locale used for formatting. */
	locale?: string;
	/** Accessible label for the calendar. */
	calendarLabel?: string;
	/** Whether the initial focus target is enabled. */
	initialFocus?: boolean;
	/** Whether the Today control is shown. */
	showToday?: boolean;
	/** Label for the Today control. */
	todayLabel?: string;
	/** Additional classes for the outer element. */
	class?: string;
};
