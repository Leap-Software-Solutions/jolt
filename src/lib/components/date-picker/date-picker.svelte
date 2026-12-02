<script lang="ts" module>
	import type { DateValue } from '@internationalized/date';

	export type DatePickerValue = DateValue;
	export type DatePickerWeekStartsOn = 0 | 1 | 2 | 3 | 4 | 5 | 6;

	export type Props = {
		/** Current value. */
		value?: DateValue;
		/** Called after the value changes. */
		onValueChange?: (value: DateValue | undefined) => void;
		/** Controls whether the surface is open. */
		open?: boolean;
		/** Called when the open state changes. */
		onOpenChange?: (open: boolean) => void;
		/** Placeholder shown before a value is entered. */
		placeholder?: string;
		/** Accessible label when no visible label is present. */
		ariaLabel?: string;
		/** Accessible label for the calendar. */
		calendarLabel?: string;
		/** Minimum accepted value. */
		minValue?: DateValue;
		/** Maximum accepted value. */
		maxValue?: DateValue;
		/** Disables the control. */
		disabled?: boolean;
		/** Whether the control is read-only. */
		readonly?: boolean;
		/** Locale used for formatting. */
		locale?: string;
		/** First day of the week. */
		weekStartsOn?: DatePickerWeekStartsOn;
		/** Additional classes for the trigger, which is the visible outer control. */
		class?: string;
		/** Additional classes for the trigger. */
		triggerClass?: string;
		/** Additional classes for the popover content. */
		contentClass?: string;
		/** Additional classes for the calendar. */
		calendarClass?: string;
	};
</script>

<script lang="ts">
	import { DateFormatter, getLocalTimeZone } from '@internationalized/date';
	import { CalendarIcon } from '@lucide/svelte';
	import { cls } from '../../utils/index.js';
	import { Button } from '../button/index.js';
	import { Calendar } from '../calendar/index.js';
	import type { CalendarValue } from '../calendar/types.js';
	import { Popover } from '../popover/index.js';

	let {
		value = $bindable(),
		onValueChange,
		open = $bindable(false),
		onOpenChange,
		placeholder = 'Pick a date',
		ariaLabel = 'Choose a date',
		calendarLabel = 'Choose a date',
		minValue,
		maxValue,
		disabled,
		readonly,
		locale = 'en',
		weekStartsOn,
		class: className,
		triggerClass,
		contentClass,
		calendarClass,
	}: Props = $props();

	const formatter = $derived(new DateFormatter(locale, { dateStyle: 'medium' }));
	const displayValue = $derived(
		value ? formatter.format(value.toDate(getLocalTimeZone())) : placeholder,
	);

	function closePopover(): void {
		open = false;
		onOpenChange?.(false);
	}

	function handleValueChange(next: CalendarValue | undefined): void {
		if (!next || Array.isArray(next) || 'start' in next) return;
		value = next;
		onValueChange?.(next);
		closePopover();
	}
</script>

<Popover
	ariaLabel="Choose a date"
	bind:open
	{onOpenChange}
	contentClass={cls('w-auto p-3', contentClass)}
>
	{#snippet trigger(props)}
		<Button
			{...props}
			variant="outline"
			{disabled}
			aria-label={`${ariaLabel}: ${displayValue}`}
			class={cls('w-56 justify-start gap-2 text-left font-normal', triggerClass, className)}
		>
			<CalendarIcon class="size-4 text-muted-foreground" />
			<span class={cls(!value && 'text-muted-foreground')}>{displayValue}</span>
		</Button>
	{/snippet}

	<Calendar
		{value}
		onValueChange={handleValueChange}
		{minValue}
		{maxValue}
		{disabled}
		{readonly}
		{locale}
		{weekStartsOn}
		{calendarLabel}
		initialFocus
		class={calendarClass}
	/>
</Popover>
