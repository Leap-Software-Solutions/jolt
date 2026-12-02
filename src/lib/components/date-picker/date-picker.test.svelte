<script lang="ts">
	import { CalendarDate } from '@internationalized/date';
	import DatePicker from './date-picker.svelte';
	import type { DatePickerValue } from './date-picker.svelte';

	let value = $state<DatePickerValue | undefined>(new CalendarDate(2026, 11, 3));
	let open = $state(false);
	let openEvents = $state<boolean[]>([]);
</script>

<DatePicker
	bind:value
	bind:open
	ariaLabel="Start date"
	class="custom-picker-trigger"
	calendarClass="custom-picker-calendar"
	onOpenChange={(next) => (openEvents = [...openEvents, next])}
/>
<span data-testid="date">{value?.toString() ?? ''}</span>
<span data-testid="open-events">{openEvents.join(',')}</span>
