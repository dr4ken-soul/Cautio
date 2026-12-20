# Cautio email templates

HTML email bodies for Supabase Authentication, then Emails, then Templates.
Paste each file into its matching template. Supabase fills the `{{ . }}` variables.

| Template | File | Subject |
|---|---|---|
| Confirm sign up | `confirm-signup.html` | Confirm your Cautio account |
| Reset password | `reset-password.html` | Reset your Cautio password |
| Magic link or OTP | `magic-link.html` | Your Cautio sign-in link |

To change the button text, edit only the words inside the `<a>` tag. Keep
`{{ .ConfirmationURL }}` exactly as written. The templates do not show the one-time
code, because the app has no field that accepts it.
