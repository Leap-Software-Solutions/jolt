export type StepperStepStatus = 'complete' | 'current' | 'pending' | 'error';

export type StepperStep = {
	/** Stable step identifier. */
	id: string;
	/** Visible label. */
	label: string;
	/** Supporting description. */
	description?: string;
	/** Current status. */
	status: StepperStepStatus;
	/** Destination URL. */
	href?: string;
};

export type StepperOrientation = 'horizontal' | 'vertical';

export type Props = {
	/** Steps shown in the process. */
	steps: StepperStep[];
	/** Layout direction. */
	orientation?: StepperOrientation;
	/** Accessible label when no visible label is present. */
	ariaLabel?: string;
	/** Called when a step is activated. */
	onStepActivate?: (step: StepperStep) => void;
	/** Additional classes for the outer element. */
	class?: string;
};
