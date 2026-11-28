import './preview.css';
import { withThemeByClassName } from '@storybook/addon-themes';
import type { Preview } from '@storybook/svelte-vite';

const preview: Preview = {
	parameters: {
		layout: 'centered',
		options: {
			storySort: {
				method: 'alphabetical',
				order: [
					'Foundations',
					[
						'Introduction',
						'Installation',
						'Theming',
						'Typography',
						'Component guidelines',
						'Documenting components',
						'Accessibility',
					],
					'Actions',
					'Forms',
					[
						'Form Tooling',
						'Calendar',
						'Checkbox',
						'Checkbox Field',
						'Combobox',
						'Date Picker',
						'Date Range Picker',
						'Email Input',
						'File Upload',
						'Inline Edit',
						'Input',
						'Input OTP',
						'Label',
						'Multi Select',
						'Radio Group',
						'Select',
						'Select Field',
						'Slider',
						'Switch',
						'Tags Input',
						'Text Field',
						'Textarea',
						'Textarea Field',
						'Time Picker',
					],
					'Data Display',
					'Feedback',
					'Navigation',
					'Layout',
					'Overlays',
					'Patterns',
					'Chat',
					[
						'Overview',
						'Actions',
						'Approval Request',
						'Attachments',
						'Composer',
						'Loader',
						'Message',
						'Reasoning',
						'Sources',
						'Suggestions',
						'Tool Call',
						'Viewport',
					],
					'*',
				],
			},
		},
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
			},
		},
		a11y: {
			test: 'error',
		},
	},
	decorators: [
		withThemeByClassName({
			themes: {
				light: '',
				dark: 'dark',
			},
			defaultTheme: 'light',
		}),
	],
};

export default preview;
