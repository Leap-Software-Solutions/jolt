`Stepper` displays ordered progress through a build, review, approval, or onboarding flow. Use it to orient the reader in a multi-stage process.

## Usage

```svelte
<Stepper
	steps={[
		{ id: 'build', label: 'Build', status: 'complete' },
		{ id: 'test', label: 'Test', status: 'current' },
		{ id: 'deploy', label: 'Deploy', status: 'pending' },
	]}
	ariaLabel="Release progress"
/>
```

Use `orientation="vertical"` in side panels. A step can navigate with `href` or `onStepActivate`; without either, the stepper is display-only. Place the actions that advance a step outside the stepper.

## Accessibility

The current step is marked with `aria-current="step"`, and status is announced alongside the label. Linked steps are single interactive surfaces, and connectors are not pointer targets. Complete steps use the success colour, the current step uses info, and errors use destructive.

## Related

Use `Progress` for continuous completion and `Timeline` for a historical event log.
