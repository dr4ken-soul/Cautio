# Cautio email templates

These are HTML email bodies for Supabase Authentication, then Emails, then Templates.
Paste each file into the matching template. Supabase fills the `{{ . }}` variables itself.

| Template | File | Subject |
|---|---|---|
| Confirm sign up | `confirm-signup.html` | Confirm your Cautio account |
| Reset password | `reset-password.html` | Reset your Cautio password |
| Magic link or OTP | `magic-link.html` | Your Cautio sign-in link |

## How they are built

- Nested tables with inline styles, because email clients strip modern CSS.
- 600 px fluid container, readable without a media query.
- The Cautio palette: paper `#F5F2EB`, ink `#1C1B19`.
- A preheader line for the inbox preview, hidden in the body.
- A text button that survives images being blocked, with the full link as a fallback.
- The one-time code as an alternative to the link.
- Instrument Sans and IBM Plex Mono, with Arial and Consolas fallbacks.
- `role="presentation"` on layout tables, `lang="en"`, real headings.

## Optional changes

- Add the Cautio symbol by hosting `cautio-logo.png` at a public URL and adding an `<img>` with alt text. Most inboxes block images by default, so the text header stays.
- To use your own button text, change only the text inside the `<a>`.
- Keep the `{{ .ConfirmationURL }}`, `{{ .Token }}` and `{{ .Email }}` variables exactly as written.
