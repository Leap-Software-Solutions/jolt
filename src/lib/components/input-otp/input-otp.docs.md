`InputOTP` renders a fixed-length numeric one-time code in visible slots. It uses one hidden input behind the decorative slots, preserving paste, numeric mobile keyboards, and browser one-time-code autofill.

## Usage

```svelte
<InputOTP bind:value ariaLabel="Verification code" onComplete={verifyCode} />
```

The default length is six. Non-digits are dropped and the value is capped at `length`. `onValueChange` fires for every accepted change; `onComplete` fires when typing or pasting fills the code. Use `invalid`, `describedBy`, and `disabled` for field composition.

## Accessibility

The hidden input owns focus and the accessible name. The visible slots are decorative, so do not add labels to them. Keep the completion callback separate from verification side effects when the consumer needs to retry or resend.

## Related

Use `TextField` for a general code entry field and `EmailInput` for invite addresses.
