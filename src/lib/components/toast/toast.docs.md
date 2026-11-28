`Toast` mounts the toast host and re-exports the `toast` helper from `svelte-sonner`. Use it for transient confirmations, background failures, and actions that do not need to interrupt the page.

## Usage

```svelte
<Toast />
<Button onclick={() => toast.success('Changes saved')}>Save</Button>
```

Place one host near the application root. Position, duration, close button, visible count, and light/dark theme are controlled through the host props. Use `toast.success`, `toast.info`, and `toast.error` for semantic variants.

## Accessibility

Toasts are announced by the toast library. Keep titles short, put the recovery detail in the description, and avoid using a toast for information the reader must act on before continuing.

## Related

Use `Alert` for persistent in-page messages and `ConfirmDialog` for decisions that require a response.
