# BUILD_GUIDE.md: Cautio

## Standing command: complete implementation

**This is a command. Any agent reading this file must follow it.**

"Build completely" means implement everything from beginning to end: every requested feature, function, integration, configuration and deployment. This includes live integrations, not only local implementations, mockups or partial builds.

Nothing may be skipped, postponed or left unfinished. Complete the implementation, run every possible test, verify functionality and fix every issue found.

The only acceptable remaining steps are (1) `.env` credentials or secrets that require the user's input, and (2) final live testing or confirmation that requires the user's participation.

Never claim a task is complete while any implementation remains unfinished. If genuinely blocked by an external dependency or permission, explain the blocker and exactly what is needed.

**Definition of done:** everything requested is fully built, integrated live as well as locally, configured and verified, with nothing outstanding except the two permitted steps above.

**Repository:** https://github.com/dr4ken-soul/Cautio

## 1. Before the first line of code

1. The user approves `FRONTEND_SPEC.md`, `APP_BLUEPRINT.md`, `CLAUDE.md`, `PAGE_COPY.md`, `CHANGE_002_accounts_history_and_app.md` and this guide.
2. All decisions are approved (CHANGE_002 section 0A). The only open items are in CHANGE_002 section 0B. Build from the approved parts.
3. A new repository is created for this build. Post-build checks are listed in `FRONTEND_SPEC.md` Section 13 and section 8 below.

## 2. Accounts and keys (user steps)

Each step below is the user's to take. The agent guides the user through it and never creates an account on their behalf.

1. **Didit.** Sign up at https://business.didit.me with the homeplug.cc work email. On the workflow screen ("Choose your first workflow"), choose Skip to console: the bank account check is a direct API call and needs no workflow, so do not pay for or create a KYC workflow. In "What will you use Didit for?", keep Identity verification ticked and leave Transaction monitoring and Authentication unticked. Enable the bank account check in the Identity verification product. Confirm the $10 monthly credit appears in billing. Its exact location and the live price are confirmed after the build (section 8).
3. **Supabase.** Create a project at https://supabase.com/dashboard (free plan), choose a region, set a database password, and wait for the project to be ready. Open the SQL editor and run the schema in CHANGE_002 Revision A.6. Copy `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY` from the API settings. Keep the service role key secret.
4. **Email sign-in.** Turn on Email under Authentication, then Providers. Set up the Gmail app password and custom SMTP as in CHANGE_002 Revision A.7.
5. **Google Cloud (optional).** Follow CHANGE_002 Revision A.8 if Google sign-in is wanted.
2. **Monnify (build, sandbox).** Sign up at https://app.monnify.com/create-account with an email, a phone number and a business name. Copy the sandbox API key and secret key from the dashboard (Developers, then API Keys & Contracts). Use them only with `https://sandbox.monnify.com`. Never paste them into chat or into any file in the repository.
6. **Groq.** Create an API key. Zero Data Retention is already on for this account (the user set it). No further action.
7. **Cloudflare (optional alternative).** Only if the Groq route is unavailable. Create an account and a Workers AI token, then agree to the Meta licence once (section 2A).
8. **Vercel.** Create the project. Add the environment variables listed in CHANGE_002 section 13 in the Vercel dashboard.

## 2A. Vision providers (user steps, with direct links)

**Groq (primary)**
1. Open https://console.groq.com/keys, sign in, and create an API key. Copy it once; Groq will not show it again.
2. Open https://console.groq.com/playground?model=qwen/qwen3.8-27b. Tested on an OPay alert: all 9 fields correct.
3. Optional: one request from a terminal, replacing `YOUR_GROQ_KEY`:
   `curl https://api.groq.com/openai/v1/chat/completions -H "Content-Type: application/json" -H "Authorization: Bearer YOUR_GROQ_KEY" -d '{"model":"qwen/qwen3.8-27b","messages":[{"role":"user","content":[{"type":"text","text":"What is in this image?"},{"type":"image_url","image_url":{"url":"https://upload.wikimedia.org/wikipedia/commons/f/f2/LPU-v1-die.jpg"}}]}]}'`
4. Add the Groq key to the environment variables.

**Cloudflare (optional alternative)**
1. Sign up at https://dash.cloudflare.com/sign-up/workers-and-pages, then log in.
2. Open https://dash.cloudflare.com/?to=/:account/ai/workers-ai. Copy your Account ID shown on that page.
3. Create the token at https://dash.cloudflare.com/profile/api-tokens: select Create Token, use the Workers AI template (or a custom token with Workers AI Read and Workers AI Edit), create it, and copy it once.
4. Agree to the Meta licence, once, replacing the two placeholders:
   `curl https://api.cloudflare.com/client/v4/accounts/ACCOUNT_ID/ai/run/@cf/meta/llama-3.2-11b-vision-instruct -X POST -H "Authorization: Bearer API_TOKEN" -d '{"prompt":"agree"}'`

## 3. Setup

1. Create the Next.js app with the App Router and Tailwind CSS. Pin each package version in the lockfile.
2. Add Instrument Sans and IBM Plex Mono. Both are SIL Open Font License 1.1, confirmed. Copy each font's OFL text into the repository, and use the fonts unmodified.
3. Add the `@theme` block from `FRONTEND_SPEC.md` Section 4 to the global stylesheet.
4. Copy `cautio-gate-illustration.jpg` from https://github.com/dr4ken-soul/Cautio/tree/main/assets into `public/`, and render it as an img element with the alt text recorded in `FRONTEND_SPEC.md` Section 11. Copy `cautio-logo.png` into `public/`, apply ink #1C1B19 with a CSS mask, and use `cautio-favicon.png` for the favicon and a 180 px apple icon. Ignore the `.img` file in the assets folder.
   Copy `hero-cautio.jpg` from the same assets folder into `public/` and use it as the landing hero background (CHANGE_002 Revision C).
5. Produce `grain-tile.png` as a small static tile under 10 KB, and place it in `public/`.
6. Add `.env.local` with placeholder names only. Confirm `.env.local` is in `.gitignore`.

## 4. Build order

Follow `APP_BLUEPRINT.md` Section 12, in order:

1. Layout, tokens, fonts, header, footer, headline, subline, input panel and button, matching the classes in `FRONTEND_SPEC.md` Section 4.
2. Illustration slot and empty state.
3. Ledger and verdict, driven by fixed sample data, matching the timings in `FRONTEND_SPEC.md` Section 7.
4. `lib/verdict.ts` and its unit tests (Vitest).
5. `/api/extract` for pasted text, then for screenshots (Groq; Cloudflare only if used).
6. `/api/check/account` against the Monnify sandbox (`ACCOUNT_CHECK_PROVIDER=monnify`). Didit is wired for live use only.
7. `/api/check/urgency`.
8. Errors, offline, cancel, clear and retry, each as specified.
9. `/how-it-works` and `/privacy`, using the approved copy in `PAGE_COPY.md`.
10. Top up Didit, set `ACCOUNT_CHECK_PROVIDER=didit`, and run one live check.
11. Supabase Auth: sign-up, confirmation email, sign-in, password reset, Google sign-in, sessions, `GET /api/auth/session`, sign-out (CHANGE_002 Revision A).
12. Supabase schema and saved checks: save, list and delete, owner only (CHANGE_002 sections 6 to 8).
13. `/app/history`.
14. `/sign-in` and `/sign-up` (approved copy in PAGE_COPY.md).
15. The landing page at `/`, once its sections are approved.

## 5. Testing

- **Automated, unit (Vitest):** every row combination in `lib/verdict.ts`, all four Didit results, and the Monnify mapping.
- **Automated, browser (Playwright):** empty, running, Clear, Review, Stop, cancel, offline, upload too large, upload unreadable, clear.
- **Manual on phone and desktop:** every state above, at 360 px, 768 px and 1280 px. Record the device, browser and result.
- **Accessibility:** keyboard-only run from start to verdict. A contrast check for each verdict colour against the paper colour, with the ratio recorded.
- **Live:** one real Didit check with a real account, run by the user.
- **Server tests (CHANGE_002 Revision A.12):** row level security: a user reads and deletes only their own saved checks; `GET /api/auth/session` never returns the user ID, email or token; `/app/history` returns only the signed-in user's rows; an invalid reset link shows the message.
- **Client tests (CHANGE_002 Revision A.12):** `/app` and `/app/history` redirect signed-out visitors; sign-in and sign-up redirect signed-in visitors; an unconfirmed account cannot reach `/app`; "Sign out" stays visible until the session check confirms it has ended.
- **Manual, with the real services, on the deployed URL:** sign up with email, confirm the email, sign in, reset a password, sign in with Google, reload and keep the session, save a check, delete it, sign out, then `/app/history` redirects to `/sign-in`. Record the arrival time of each email.
- **Secrets:** search the built output for each key name and confirm it is absent from the client bundle.

## 6. Deployment

1. Connect the repository to the Vercel project.
2. Set the environment variables in the Vercel dashboard: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, plus the existing keys (CHANGE_002 Revision A.9). The user adds the secret values.
3. Deploy. Confirm the production URL loads each route directly.
4. Run the live Didit check on the production URL.

## 7. Submission (Zura Hack: Beta Edition)

- Submit from the workspace, following the hackathon rules.
- Post the demo video on X, no longer than 2 minutes, with the tag #zurahack and @zura_hack. Paste the post link into the workspace.
- The code repository must be public. Credit each library and API in the write-up.
- All code in this repository is written for this build.
- The README states that the account name check runs against Monnify's sandbox in this build. The hackathon rules do not require live data.

## 8. After the build (the build agent, then the user)

Once Cautio is fully built, configured and tested with all environment variables in place, the build agent does the following and then asks the user to verify each result:

1. Confirms where the bank account check sits in the Didit console and records it.
2. Looks up the current pricing in Didit's documentation, reads the live price per check and the top-up amount, and records them.
3. Records which banks in `BANK_LIST.md` return names in the Monnify sandbox.
4. Records whether the Monnify sandbox bank list matches the live list.

<!-- BEGIN:preserved-build-record -->
**Build result (18 December 2026):** Cautio is built and live at https://cautio-nine.vercel.app. Groq image extraction, the Monnify sandbox Name Enquiry and all three production routes were verified. The Didit account check needs the 6-digit NIP bank code and a funded account; the configured key returned `402` (not enough credits), so the top-up at https://business.didit.me is the remaining user step.
<!-- END:preserved-build-record -->
