<script lang="ts" module>
	import type { ButtonSize, ButtonVariant } from '../button/index.js';

	export type Props = {
		/** Value to copy. Omit when using getValue. */
		value?: string;
		/** Resolves the value on demand, for example from an endpoint. */
		getValue?: () => Promise<string>;
		/** Visible label. */
		label?: string;
		/** Accessible label for the copy action. */
		copyLabel?: string;
		/** Announcement shown after copying. */
		copiedLabel?: string;
		/** Announcement shown while getValue is pending. */
		loadingLabel?: string;
		/** Announcement shown when copying fails. */
		errorLabel?: string;
		/** Announcement shown when clipboard access is unavailable. */
		unavailableLabel?: string;
		/** Visual treatment. */
		variant?: ButtonVariant;
		/** Visual size. */
		size?: ButtonSize;
		/** Time in milliseconds before the copied state resets. */
		timeout?: number;
		/** Disables the control. */
		disabled?: boolean;
		/** Additional classes for the outer element. */
		class?: string;
		/** Called after a value is copied. */
		onCopy?: (value: string) => void;
		/** Called when copying fails. */
		onError?: (error: unknown) => void;
	};
</script>

<script lang="ts">
	import { CheckIcon, CircleXIcon, ClipboardIcon, LoaderCircleIcon } from '@lucide/svelte';
	import { onMount } from 'svelte';
	import { copyText, isClipboardAvailable } from '../../utils/clipboard.js';
	import { Button } from '../button/index.js';

	type CopyStatus = 'idle' | 'loading' | 'copied' | 'error';

	let {
		value,
		getValue,
		label,
		copyLabel = 'Copy',
		loadingLabel = 'Loading',
		copiedLabel = 'Copied',
		errorLabel = 'Copy failed',
		unavailableLabel = 'Clipboard unavailable',
		variant = 'ghost',
		size = label ? 'sm' : 'icon',
		timeout = 1800,
		disabled = false,
		class: className,
		onCopy,
		onError,
	}: Props = $props();

	let status = $state<CopyStatus>('idle');
	let isAvailable = $state(true);
	let resetTimer: ReturnType<typeof setTimeout> | undefined;
	let previousValue: string | undefined;

	onMount(() => {
		isAvailable = isClipboardAvailable();
	});

	$effect(() => {
		if (previousValue === value) return;
		previousValue = value;
		resetStatus();
	});

	$effect(() => {
		return () => {
			if (resetTimer) clearTimeout(resetTimer);
		};
	});

	const canCopy = $derived(Boolean(getValue) || value !== undefined);
	const isDisabled = $derived(disabled || !isAvailable || !canCopy || status === 'loading');
	const stateLabel = $derived(getStateLabel());
	const announcement = $derived(getAnnouncement());

	function getStateLabel(): string {
		if (!isAvailable) return unavailableLabel;
		if (status === 'loading') return loadingLabel;
		if (status === 'copied') return copiedLabel;
		if (status === 'error') return errorLabel;
		return label ?? copyLabel;
	}

	function getAnnouncement(): string {
		if (status === 'loading') return `${loadingLabel}.`;
		if (status === 'copied') return `${copiedLabel}.`;
		if (status === 'error') return `${errorLabel}.`;
		return '';
	}

	function resetStatus(): void {
		if (resetTimer) {
			clearTimeout(resetTimer);
			resetTimer = undefined;
		}
		status = 'idle';
	}

	async function handleCopy(): Promise<void> {
		if (status === 'loading') return;
		resetStatus();

		let nextValue = value;

		if (getValue) {
			status = 'loading';

			try {
				nextValue = await getValue();
			} catch (error: unknown) {
				status = 'error';
				onError?.(error);
				return;
			}
		}

		if (nextValue === undefined) {
			status = 'error';
			onError?.(new Error('CopyButton requires a value or getValue.'));
			return;
		}

		try {
			await copyText(nextValue);
			status = 'copied';
			onCopy?.(nextValue);
			resetTimer = setTimeout(() => {
				status = 'idle';
				resetTimer = undefined;
			}, timeout);
		} catch (error: unknown) {
			status = 'error';
			onError?.(error);
		}
	}
</script>

<Button
	{variant}
	{size}
	disabled={isDisabled}
	data-slot="copy-button"
	class={className}
	title={stateLabel}
	aria-label={label ? undefined : stateLabel}
	onclick={handleCopy}
>
	{#if status === 'loading'}
		<LoaderCircleIcon class="animate-spin" />
	{:else if status === 'copied'}
		<CheckIcon class="text-brand-strong" />
	{:else if status === 'error'}
		<CircleXIcon class="text-destructive" />
	{:else}
		<ClipboardIcon />
	{/if}
	{#if label}
		<span>{stateLabel}</span>
	{/if}
</Button>
<span class="sr-only" role="status" aria-live="polite">{announcement}</span>
