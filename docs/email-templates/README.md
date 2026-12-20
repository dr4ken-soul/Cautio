# Cautio email templates

HTML email bodies for Supabase Authentication, then Emails, then Templates.
Paste each file into its matching template. Supabase fills the `{{ . }}` variables.

| Template | File | Subject |
|---|---|---|
| Confirm sign up | `confirm-signup.html` | Confirm your Cautio account |
| Reset password | `reset-password.html` | Reset your Cautio password |
| Magic link or OTP | `magic-link.html` | Your Cautio sign-in link |

To change the button text, edit only the words inside the `<a>` tag. Keep
`{{ .ConfirmationURL }}`, `{{ .Token }}` and `{{ .Email }}` exactly as written.
