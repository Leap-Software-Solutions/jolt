import type { Snippet } from 'svelte';

export type MetricDeltaDirection = 'up' | 'down' | 'flat';
export type MetricDeltaTone = 'positive' | 'negative' | 'neutral';

export type MetricDelta = {
	/** Delta value. */
	value: string | number;
	/** Direction of the change. */
	direction?: MetricDeltaDirection;
	/** Semantic tone. */
	tone?: MetricDeltaTone;
};

export type Props = {
	/** Visible label. */
	label: string;
	/** Current value. */
	value: string | number;
	/** Optional metric delta. */
	delta?: MetricDelta;
	/** Optional sparkline visualisation. */
	sparkline?: Snippet;
	/** Shows the loading state. */
	loading?: boolean;
	/** Validation message or failure state. */
	error?: string;
	/** Additional classes for the outer element. */
	class?: string;
};
