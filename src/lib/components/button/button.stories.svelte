<script lang="ts" module>
	import { PencilIcon } from '@lucide/svelte';
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import componentDocs from './button.docs.md?raw';
	import Button from './button.svelte';

	const { Story } = defineMeta({
		title: 'Actions/Button',
		component: Button,
		tags: ['autodocs'],
		parameters: {
			layout: 'centered',
			docs: {
				description: { component: componentDocs },
			},
		},
		argTypes: {
			ref: {
				control: false,
				table: { disable: true },
			},
			variant: {
				control: 'select',
				options: ['default', 'outline', 'secondary', 'ghost', 'destructive', 'brand', 'link'],
			},
			size: {
				control: 'select',
				options: ['sm', 'default', 'lg', 'icon'],
			},
		},
	});
</script>

<Story
	name="Default"
	parameters={{
		docs: { description: { story: 'The default treatment for the primary action in a region.' } },
	}}
>
	Save changes
</Story>

<Story
	name="Outline"
	args={{ variant: 'outline' }}
	parameters={{
		docs: {
			description: {
				story: 'A bordered treatment for secondary actions that still need emphasis.',
			},
		},
	}}
>
	Save changes
</Story>

<Story
	name="Secondary"
	args={{ variant: 'secondary' }}
	parameters={{
		docs: { description: { story: 'A filled secondary treatment for supporting actions.' } },
	}}
>
	Save changes
</Story>

<Story
	name="Ghost"
	args={{ variant: 'ghost' }}
	parameters={{
		docs: {
			description: {
				story: 'A low-emphasis treatment for actions inside dense or already-bordered surfaces.',
			},
		},
	}}
>
	Save changes
</Story>

<Story
	name="Destructive"
	args={{ variant: 'destructive' }}
	parameters={{
		docs: {
			description: {
				story: 'An irreversible action that must stand apart from the surrounding controls.',
			},
		},
	}}
>
	Delete asset
</Story>

<Story
	name="Brand"
	args={{ variant: 'brand' }}
	parameters={{
		docs: {
			description: { story: 'The gold accent reserved for a focused branded call to action.' },
		},
	}}
>
	Start now
</Story>

<Story
	name="Link"
	args={{ variant: 'link', href: '#' }}
	parameters={{
		docs: {
			description: {
				story: 'An inline action rendered as a link because the destination is navigation.',
			},
		},
	}}
>
	Read the docs
</Story>

<Story
	name="Small"
	args={{ size: 'sm' }}
	parameters={{
		docs: {
			description: { story: 'The compact height for toolbars, table rows, and tight layouts.' },
		},
	}}
>
	Save changes
</Story>

<Story
	name="Large"
	args={{ size: 'lg' }}
	parameters={{
		docs: { description: { story: 'The taller treatment for prominent page-level actions.' } },
	}}
>
	Save changes
</Story>

<Story
	name="Icon"
	args={{ size: 'icon', 'aria-label': 'Edit' }}
	parameters={{
		docs: {
			description: { story: 'An icon-only action; the accessible name comes from `aria-label`.' },
		},
	}}
>
	<PencilIcon />
</Story>

<Story
	name="Disabled"
	args={{ disabled: true }}
	parameters={{
		docs: {
			description: { story: 'Unavailable until the surrounding workflow allows the action.' },
		},
	}}
>
	Save changes
</Story>
