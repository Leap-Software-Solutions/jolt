<script lang="ts">
	import { CalendarDate } from '@internationalized/date';
	import DateRangePicker, { type DateRangeValue } from './date-range-picker.svelte';

	let value = $state<DateRangeValue>({
		start: new CalendarDate(2026, 11, 3),
		end: undefined,
	});
	let open = $state(false);
	let openEvents = $state<boolean[]>([]);
</script>

<DateRangePicker
	bind:value
	bind:open
	ariaLabel="Reporting period"
	class="custom-range-trigger"
	calendarClass="custom-range-calendar"
	onOpenChange={(next) => (openEvents = [...openEvents, next])}
/>
<span data-testid="range">
	{value.start?.toString() ?? ''} – {value.end?.toString() ?? ''}
</span>
<span data-testid="open-events">{openEvents.join(',')}</span>
