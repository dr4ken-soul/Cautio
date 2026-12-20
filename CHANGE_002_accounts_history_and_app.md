# CHANGE 002: Accounts, saved history, sign-in, and the app area

Status: all decisions are approved by the user, except the items in section 0B. This document replaces the earlier version in full. Where any other file disagrees with it, this document wins, and that file must be corrected.

## 0A. Approved by the user (final)

- Landing page at `/`. The check tool moves to `/app`. Saved history at `/app/history`. Account page at `/app/account`.
- Sign-in and sign-up use Supabase Auth: email and password, or Google. Privy is not used (Privy does not support password login).
- Two sign-in pages: `/sign-up` (create an account) and `/sign-in` (existing user). Each links to the other.
- Forgot password: yes, by email. Reset link opens `/reset-password`.
- Sign-up: email confirmation required before the first sign-in; password of at least 8 characters. No username.
- Email sending: the user's own Gmail, through Gmail's SMTP server with an app password. No domain. Resend is not used.
- Session: up to 3 days, ending earlier when the user signs out.
- Saved checks store the full 10-digit account number, the four details and the verdict. Nothing else.
- Saving a check is opt-in, one verdict at a time. Saved checks are kept until the user deletes them.
- Account deletion: yes. A delete-account button on `/app/account`. It deletes the user's saved checks and their account.
- Privacy page: the corrections in section 12, and the generic provider line in section 11 of PAGE_COPY.md, are approved.
- Landing page: sections (hero, how it works, privacy promise, verdict meanings, sign-in call to action, footer), their order, their layout patterns, their copy, and their motion (rows arrive in sequence, 320 ms each, 140 ms between rows, once).
- Navigation: a slim bar that hides on scroll down and returns on scroll up (200 ms), with one text action, "Check a payment". Not a filled button.
- Footer: grouped (Product, Trust, Account) with one data line.
- Page transitions: a 240 ms fade.
- Buttons and feedback: a colour change on press (120 ms), a short toast after saving, an inline message on errors.
- Saved checks list: 50 per page, with "Load more". Deleting a check asks for confirmation in a dialog.
- Icons: inline SVG, hand-drawn, one family.
- Repository licence: MIT.
- Build order: approved as in BUILD_GUIDE section 4.
- Copy on every new page: approved as written in PAGE_COPY.md.
- Demo and README: say that the account name check runs against Monnify's sandbox in this build.
- Delegated to the assistant, and accepted: the hero layout (headline first, then the verdict desk as it works), the sign-in and sign-up layout (one centred column), the history layout (list and detail side by side on wide screens; list then full page on phones).
- Hero background: rules approved (no people, no text, no logos, no cards, no money, no phones; room for the headline). Image: `assets/hero-cautio.jpg`, licence confirmed by the user (Revision C).

## 0B. Still open

1. Hero image file check: confirmed by the build agent: `assets/hero-cautio.jpg` is 2688x1512, exactly 16:9.
2. Headline contrast over the hero image: measured by the build agent, using the paper overlay if needed.
3. Gmail SMTP test: configured by the owner (20 December 2026). One confirmation email and one reset email to a second address are still to be recorded.
4. Google consent screen: the build agent records whether Google asks for a domain for public sign-in, and reports it.

## 1. Scope

The landing page, the check tool, saved history, account page, sign-in and sign-up, forgot and reset password, the two static pages, and the auth callback. The core check, the Monnify sandbox name check, the Didit live check and the Qwen screenshot reading are unchanged.

## 2. Decisions summary

See section 0A. Every decision is there, with its approval.

## 3. Routes

| Path | Purpose | Who may open it | If not allowed | Back | Direct link and refresh | State kept |
|---|---|---|---|---|---|---|
| `/` | Landing page | Everyone | Not applicable | Browser back | Yes | None |
| `/how-it-works` | What each check does | Everyone | Not applicable | Browser back | Yes | None |
| `/privacy` | Privacy page | Everyone | Not applicable | Browser back | Yes | None |
| `/sign-up` | Create an account | Everyone | If signed in, redirect to `/app` | Browser back | Yes | None |
| `/sign-in` | Sign in | Everyone | If signed in, redirect to `/app` | Browser back | Yes | None |
| `/forgot-password` | Email a reset link | Everyone | Not applicable | Browser back | Yes | None |
| `/reset-password` | Set a new password | Anyone with a valid reset link | Message and link to `/forgot-password` | Browser back | Yes | None |
| `/auth/callback` | Completes confirmation, reset and Google sign-in, then redirects | Everyone | Invalid link: redirect to `/sign-in` with a message | n/a | n/a | None |
| `/app` | Check tool | Signed in only | Redirect to `/sign-in?next=/app`; the landing button opens a sign-in dialog first | Browser back | Yes | `?id=<uuid>` prefills the check |
| `/app/history` | Saved checks | Signed in only | Redirect to `/sign-in?next=/app/history` | Browser back | Yes | Selected row as `?id=<uuid>` |
| `/app/account` | Email, sign out, delete account | Signed in only | Redirect to `/sign-in?next=/app/account` | Browser back | Yes | None |

`next` is honoured only when it starts with `/app`.

## 4. Sign-in and sign-up flow

The steps are in Revision A.2 (sign-in), A.3 (sign-up), A.4 (forgot and reset password) and A.8 (Google).

## 5. Sessions

Revision A.5. Supabase manages the session cookies. The server reads the user with `supabase.auth.getUser()`. The owner ID is the Supabase user ID. Sessions last up to 3 days and end earlier on sign-out.

## 6. Data model

Revision A.6. Table `saved_checks` with `owner_id` referencing `auth.users`, row level security, and owner-only policies. The `accounts` table is not used.

## 7. Saving a check

- A "Save check" button appears beside a verdict, and only after a verdict.
- Click: `POST /api/history` with the verdict's `clientId`, the four details and the verdict. The server takes the owner from the verified user, validates each field, and inserts the row.
- Success: the button changes to "Saved" and is disabled for that verdict; a toast confirms it.
- Failure: the verdict stays; an inline message appears.
- Signed out: the button is replaced by "Sign in to save checks", linking to `/sign-in?next=/app`.
- Saving the same verdict twice returns the existing row with status 200. No duplicate is created.
- Copy: approved in PAGE_COPY.md.

## 8. Saved checks and account page

- `/app/history`: the user's saved checks, newest first, 50 per page with "Load more". Each row shows date and time, recipient name, bank name, amount and currency, and the verdict as a chip with its word. Layout: list and detail side by side on wide screens; list then full page on phones.
- Deleting one check: a confirmation dialog, then `DELETE /api/history/<id>`. Copy approved.
- `/app/account`: the signed-in email, "Sign out" (text link), and "Delete account" (opens a dialog). Deleting calls `DELETE /api/account`. The server removes the saved checks and the Supabase Auth user, using `SUPABASE_SERVICE_ROLE_KEY` on the server only. Then the user is signed out and goes to `/`. On failure the account stays and a message appears. Copy approved.

## 9. Landing page at `/`

Approved sections, order, copy and layout patterns: see section 0A and PAGE_COPY.md ("Landing page copy"). Hero image: `assets/hero-cautio.jpg` (see Revision C). The landing page's top bar and footer follow section 0A.

## 10. Motion for the new pages

Approved in section 0A: landing rows in sequence (320 ms, 140 ms between rows, once), page fade (240 ms), button colour change (120 ms), top bar hide and return (200 ms). Motion on the check tool is unchanged from the approved check screen.

## 11. Top bar and footer

- Top bar on `/`, `/how-it-works` and `/privacy`: the symbol, "How it works", "Privacy", and "Sign in" or "Sign up" when signed out; "Check a payment" as the one text action on the landing page.
- Top bar on `/app`, `/app/history` and `/app/account`: the symbol, "Check", "History", the account status text, "Account" and "Sign out" as text links.
- Behaviour: slim, hides on scroll down, returns on scroll up (200 ms). Not always sticky. No filled button.
- Footer: Product ("How it works", "Check a payment"), Trust ("Privacy"), Account ("Sign in" and "Sign up" when signed out; "Sign out" when signed in), and the data line "Unsaved checks are not stored."

## 12. Superseded and corrected lines

Replaced by this document. Do not build from the old wording.

| Old wording (any core file) | Current wording |
|---|---|
| "One check screen, verdict shown in place, no history screen" | Check tool at `/app`; saved history at `/app/history`; account at `/app/account`. |
| "No account, no storage of user payments" | Accounts exist (Supabase Auth). Saved checks are stored only when the user saves them. |
| "The hackathon build stores no data" | A refresh clears the check tool. Saved checks persist on the server. |
| "Data: no database, no cookies, no analytics" | One Supabase database (`saved_checks`), Supabase session cookies, no analytics. |
| "Privy" (sign-in, session, exchange, `/auth/privy`, `cautio_session`, `CAUTIO_SESSION_SECRET`) | Supabase Auth; Revision A.5 and A.9. |
| "Photo from Unsplash or Pexels, not yet chosen" | `assets/hero-cautio.jpg` (Revision C). |
| "Continue" on sign-in and sign-up buttons | "Sign in" and "Create account", with "Continue with Google". |
| "Confirms zero data retention is on in the Groq console" (post-build) | Removed. Zero data retention is on, set by the user. |
| "Your Privy account ID" (privacy, What we keep) | "Your email address and a password stored in a secure form" (section 12 corrections). |
| "The screenshot retry" (privacy, How long we keep it) | "Nothing is kept after your check. Your details stay only on your screen until you clear them or leave the page." Replaced by: saved checks until deleted (approved). |

Privacy corrections approved by the user:
- "In short": "Cautio reads four details to run your check. Unsaved checks are not stored. A check is saved only when you choose to save it, and screenshots are never kept."
- "What we keep": "When you sign up, we keep your email address and a password stored in a secure form, so you can sign in. We keep the checks you choose to save, so you can see your history. We keep the four details and the verdict, never the screenshot. You can delete any saved check. Cautio uses cookies to keep you signed in, and no analytics."
- "Your rights": "Unsaved checks are kept nowhere, and you can delete any saved check at any time."
- Generic provider line: "Service providers that run our database, sign-in and email handle your account and the checks you choose to save, and only for those purposes."

## 13. Environment variables and set-up

Revision A.9 (variables) and A.10 (set-up steps). Keep secret values out of chat and out of the repository.

## 14. Core files

FRONTEND_SPEC.md, APP_BLUEPRINT.md, BUILD_GUIDE.md, CLAUDE.md, PAGE_COPY.md, and this document. BANK_LIST.md is unchanged.

## 15. Tests

Revision A.12 (auth, sessions, row level security) and Revision B (account deletion). Plus the history and save tests in sections 7 and 8.

## 16. Open items

Section 0B only.

---

## REVISION A: Supabase Auth, sessions, data, email and Google

### A.1 Routes
Section 3.

### A.2 Sign-in page (`/sign-in`)
- Fields: email, password.
- Buttons: "Sign in" (email and password), "Continue with Google".
- Links: "Forgot password?" to `/forgot-password`; "New user? Create an account" to `/sign-up`.
- Copy: approved in PAGE_COPY.md.

### A.3 Sign-up page (`/sign-up`)
- Fields: email, password (at least 8 characters). No username.
- Buttons: "Create account" (email and password), "Continue with Google".
- Link: "Already have an account? Sign in" to `/sign-in`.
- After "Create account": the page shows "Check your email to confirm your account." Email confirmation is required before the first sign-in.
- Google: creates the account on first use and signs in later.
- Copy: approved in PAGE_COPY.md.

### A.4 Forgot password and reset
- `/forgot-password`: one email field and "Send reset link". After sending: "If an account exists for this email, a reset link is on its way."
- The reset link opens `/auth/callback`, which opens `/reset-password`.
- `/reset-password`: new password (at least 8 characters), "Set a new password" and "Save new password". On success the user goes to `/app`.
- Invalid or expired link: "This reset link has expired. Request a new one."
- Copy: approved in PAGE_COPY.md.

### A.5 Sessions
- Supabase Auth manages sessions, through `@supabase/ssr` and middleware that refreshes the session cookie.
- The server checks the user with `supabase.auth.getUser()`. The owner ID is the Supabase user ID (a UUID). No other owner identifier is used.
- `GET /api/auth/session` returns `{ "authenticated": true, "provider": "email" | "google" }` or `{ "authenticated": false, "provider": null }`. It never returns the user ID, the email or any token.
- Session length: up to 3 days, ending earlier on sign-out. Set in the Supabase Auth JWT expiry and refresh settings.
- Sign-out: `supabase.auth.signOut()`. The UI shows signed out only after the session check confirms it. "Sign out" stays visible until then.

### A.6 Data model

```sql
create table public.saved_checks (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  client_id uuid not null,
  recipient_name text not null,
  account_number text not null,
  bank_name text not null,
  bank_code text,
  amount numeric(18,2) not null,
  currency text not null default 'NGN',
  verdict text not null check (verdict in ('Clear', 'Review', 'Stop')),
  created_at timestamptz not null default now(),
  unique (owner_id, client_id)
);

create index saved_checks_owner_created on public.saved_checks (owner_id, created_at desc);
alter table public.saved_checks enable row level security;

create policy "owner can read own checks" on public.saved_checks
  for select to authenticated using (auth.uid() = owner_id);
create policy "owner can insert own checks" on public.saved_checks
  for insert to authenticated with check (auth.uid() = owner_id);
create policy "owner can delete own checks" on public.saved_checks
  for delete to authenticated using (auth.uid() = owner_id);
```

- `account_number` holds the full 10-digit number (approved).
- The server filters every query by the owner from the verified user, never from the request.

### A.7 Email sending (Gmail SMTP)
- Supabase's built-in email sends only to the project's team members, at 2 emails per hour. It is not used for users.
- Custom SMTP, using the user's Gmail. Host `smtp.gmail.com`, port 465 (SSL). Username: the Gmail address. Password: a Gmail app password, which requires 2-Step Verification. Sender address: the same Gmail address. Sender name: "Cautio".
- In Supabase: Authentication, then SMTP Settings, then Enable Custom SMTP.
- Status (20 December 2026): custom SMTP is configured by the owner. Email delivery is verified by the owner's inbox test, not from the repository.
- Limits: about 500 emails a day for consumer Gmail. Supabase's custom SMTP starts at 30 emails an hour (raise it under Authentication, then Rate Limits, if needed).
- Caveat: Gmail is meant for personal mail. It is fine for the hackathon. A public launch needs a sender on a domain, which is outside this build.
- Test: see 0B item 4.

### A.8 Google sign-in (optional for the user)
1. Create a Google Cloud project and an OAuth client of type "Web application".
2. Add the Supabase callback URL (shown in Supabase's Google provider settings) to the OAuth client.
3. Copy the Client ID and Client secret into Supabase, under Authentication, then Sign In / Providers, then Google, and turn it on.
- Consent-screen domain requirement: see 0B item 5.
- Status (18 December 2026): the Client ID and secret are entered in Supabase. The authorize request reaches Google's sign-in. A completed Google sign-in still needs a real user in a browser (the manual test).

### A.9 Environment variables

| Name | Where | Notes |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Browser and server | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Browser and server | Public by design; protected by row level security |
| `SUPABASE_SERVICE_ROLE_KEY` | Server only | Used only for account deletion (Revision B) |
| `GROQ_API_KEY` | Server only | Screenshot reading |
| `MONNIFY_API_KEY`, `MONNIFY_SECRET_KEY` | Server only | Name check in the build (sandbox) |
| `DIDIT_API_KEY` | Server only | Name check live |
| `ACCOUNT_CHECK_PROVIDER` | Server | `monnify` in the build; `didit` live |
| `CLOUDFLARE_API_TOKEN` | Server only | Optional alternative vision provider |

Removed: `PRIVY_APP_ID`, `PRIVY_APP_SECRET`, `CAUTIO_SESSION_SECRET`.

### A.10 Set-up steps (user)
1. Supabase: create the project at https://supabase.com/dashboard (free plan). Run the schema in A.6 in the SQL editor. Copy the URL, the anon key and the service role key from the API settings. Under Authentication, confirm Email is on, and set the session length in A.5.
2. Gmail: turn on 2-Step Verification, create an app password (Google Account, Security, App passwords), and enter it in Supabase's SMTP settings (A.7).
3. Google (optional): A.8.

### A.11 Privacy wording
Section 12, and the approved text in PAGE_COPY.md.

### A.12 Tests
- Automated: a sign-up creates the account and sends a confirmation email; an unconfirmed account cannot reach `/app`; a reset link opens `/reset-password` and sets a new password; an invalid reset link shows the message; signed-out visitors cannot read `/app/history` or `/app/account`; a user cannot read or delete another user's rows (row level security, tested with two accounts); `GET /api/auth/session` never returns the user ID, email or token.
- Manual, with the real services: sign up with email, confirm, sign in, reset a password, sign in with Google, save a check, delete it, sign out. Record the arrival time of each email.

---

## REVISION B: Account page and deletion

- Route: `/app/account`, signed in only.
- Contents: the signed-in email address, "Sign out" (text link), and "Delete account" (opens a dialog).
- Dialog: "Delete your account and all saved checks? This cannot be undone." with "Delete" and "Cancel". Copy approved.
- Confirming calls `DELETE /api/account`. The server deletes the user's `saved_checks` rows and the Supabase Auth user (service role key, server only). Then the user is signed out and goes to `/`.
- On failure: the account stays; the message "We could not delete your account. Try again." appears. Copy approved.
- Tests: deleting removes the saved checks and the auth user; a deleted user cannot sign in; another user's data is untouched.

---

## REVISION C: Hero image

- File: `assets/hero-cautio.jpg` in the repository (https://github.com/dr4ken-soul/Cautio/blob/main/assets/hero-cautio.jpg).
- What it is: Pure Linen Oatmeal, a linen texture, reframed to 16:9 in Google Flow using the original as the reference. It was chosen by the assistant from the user's ten candidates.
- Use: the landing page hero background only. Behind the headline area, with the approved paper overlay if the contrast test requires it.
- Rules: no people, text, logos, cards, money or phones. Room for the headline.
- Open: 0B items 1 and 2.
