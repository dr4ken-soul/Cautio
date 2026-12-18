# Cautio: Application Blueprint

## 1. Blueprint status and source of truth

- **Project:** Cautio, a payment check web app for Zura Hack: Beta Edition
- **Date:** December 2026
- **Status:** Approved at Gate 9; updated for the Monnify build route and the Didit live route
- **Related spec:** `FRONTEND_SPEC.md` (visual, copy and interaction contract)
- **Repository:** https://github.com/dr4ken-soul/Cautio (created at or after kickoff on 7 December 2026)

### Decisions and evidence

| Statement | Type | Source | Confidence |
|---|---|---|---|
| Next.js with App Router, Tailwind | User-provided | Gate 8 | Confirmed |
| Vercel free plan hosting | User-provided | Gate 8 | Confirmed |
| Groq `qwen/qwen3.8-27b` primary vision provider, zero data retention on | User-provided; model name checked on Groq's official vision page | Gate 8 | Tested on an OPay alert: all 9 fields correct |
| Cloudflare Workers AI `@cf/meta/llama-3.2-11b-vision-instruct` optional alternative vision provider | User-provided; model page and zero data retention verified on Cloudflare | Gate 8 | Optional |
| Gemini free tier not used for real screenshots | User-provided | Gate 8 | Confirmed |
| Screenshot deleted after first read; re-upload on error | User-provided | Gate 8 | Confirmed |
| Account name check: Monnify Name Enquiry (v2) in the build, against its sandbox, which is free; Didit account check for live, after a top-up | User-provided; the Monnify sandbox returned the correct name for an OPay account and a UBA account | Gate 1, Gate 8 and the sandbox tests | Didit live terms and top-up: post-build check |
| Verdict rules: Clear, Review, Stop | User-provided | Gates 1 and 4 | Confirmed |

### System boundary

```text
[Browser: Cautio pages and check flow]
        |  POST /api/extract          (text or screenshot)
        |  POST /api/check/account    (name, account number, bank code)
        |  POST /api/check/urgency    (pasted text)
        v
[Vercel: Next.js route handlers]  --->  [Groq vision model]  (fields only, zero retention)
        |
        +----------------------------->  [Monnify sandbox Name Enquiry, build]  or  [Didit account check, live]  (name, account number, bank code)
```

This application owns the check flow, verdict logic and display. It does not own bank accounts, payments or any user record. The vision providers, Monnify and Didit are external. Nothing is stored after a check.

## 2. Product structure

### Repository layout

```text
cautio/
├── app/
│   ├── layout.tsx              Fonts, grain, header and footer
│   ├── page.tsx                Check screen (/)
│   ├── how-it-works/page.tsx   (/how-it-works)
│   ├── privacy/page.tsx        (/privacy)
│   └── api/
│       ├── extract/route.ts          POST: read the four fields
│       └── check/
│           ├── account/route.ts      POST: account name check, using the provider set by ACCOUNT_CHECK_PROVIDER
│           └── urgency/route.ts      POST: pressure-language check
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── CheckForm.tsx           Textarea, upload, button, cancel, clear
│   ├── Ledger.tsx              Rows that lock in one by one
│   ├── Verdict.tsx             Clear, Review or Stop, with reasons
│   └── Illustration.tsx        img element for the supplied JPG, empty-state slot
├── lib/
│   ├── verdict.ts              Verdict rules (pure function)
│   ├── didit.ts                Didit client (live)
│   ├── monnify.ts              Monnify Name Enquiry client (build, sandbox)
│   ├── vision.ts               Provider selection and calls
│   ├── urgency.ts              Rule list for pressure language
│   └── fields.ts               Field validation
├── public/
│   ├── grain-tile.png
│   ├── cautio-logo.png         Supplied symbol, recoloured to ink #1C1B19 by CSS mask
│   ├── cautio-gate-illustration.jpg  Supplied illustration (raster)
│   └── (favicon: cautio-favicon.png in app/)
├── tests/
│   ├── verdict.test.ts         Vitest
│   ├── didit-mapping.test.ts   Vitest
│   ├── monnify-mapping.test.ts Vitest
│   └── e2e/check.spec.ts       Playwright
└── .env.local                  Never committed
```

### Route map

| Route | Renders | Data | Notes |
|---|---|---|---|
| `/` | `page.tsx` (client check flow) | None on load | Empty state on every load |
| `/how-it-works` | Static page | None | Copy approved (PAGE_COPY.md) |
| `/privacy` | Static page | None | Copy approved (PAGE_COPY.md) |
| `POST /api/extract` | JSON | Text or image | Returns four fields |
| `POST /api/check/account` | JSON | Four fields | Calls the provider set by ACCOUNT_CHECK_PROVIDER |
| `POST /api/check/urgency` | JSON | Pasted text | Rule-based |

## 3. User flows and interaction contracts

### 3.1 Check flow

```text
[Input present]
   -> "Check payment" pressed
   -> client validates input (empty, size, type)
        invalid -> message beside field, stop
   -> step 1: POST /api/extract
        error -> upload message or "Paste the payment details", stop
        success -> fields returned, screenshot deleted on the server
   -> step 2: POST /api/check/account
        match -> Matched row
        close_match -> Unclear row
        no_match -> Failed row
        cannot_verify or error -> one retry, then "Could not run" row
   -> step 3: POST /api/check/urgency
        no pressure language -> Matched row
        pressure language -> Unclear row
   -> verdict computed by lib/verdict.ts
   -> Verdict and reasons shown
```

- Each step waits for the previous step's result before its row settles.
- Cancel aborts the active request, marks the current row "Stopped", and keeps the input.
- Offline is detected before step 1. Input is kept and no step runs.

### 3.2 Input ownership

| Surface | Pointer and touch | Keyboard | Assistive |
|---|---|---|---|
| Textarea | Native | Native | Labelled "Payment details" |
| Upload control | Click opens the picker; drag and drop accepted | Enter or Space opens the picker | Labelled by the visible text |
| Check button | Click | Enter or Space | Named "Check payment" |
| Cancel | Click | Enter or Space | Named "Cancel check", present only while running |

No gesture is needed for any action.

## 4. State model and ownership

| State | Owner | Source of truth | Lifetime | Persistence |
|---|---|---|---|---|
| Input text | `CheckForm` | React state | Until Clear or refresh | None |
| Uploaded file | `CheckForm` | React state, then deleted after the server read | Until read | None |
| Extracted fields | `CheckForm` | React state | Until Clear or refresh | None |
| Step results | `Ledger` (from `CheckForm`) | React state, one entry per row | Until Clear or refresh | None |
| Verdict | `Verdict` (derived) | Computed from step results by `lib/verdict.ts` | Derived each render | None |
| Running flag | `CheckForm` | React state | One check | None |
| Abort controller | `CheckForm` | Ref | One check | None |
| Online status | `CheckForm` | `navigator.onLine` plus fetch errors | Session | None |

### State transitions

| Current state | Event | Guard | Next state | Feedback |
|---|---|---|---|---|
| Empty | Check pressed | Input present and valid | Running, step 1 | Button disabled; row 1 pending |
| Running step N | Step succeeds | More steps remain | Running step N+1 | Row N settles |
| Running step 3 | Step succeeds | Last step | Verdict | Verdict shown |
| Running | Step fails with `cannot_verify` or error | First failure of account check | Running, retry | Row pending again |
| Running | Retry fails | Second failure | Verdict as Review, partial | Row "Could not run" |
| Running | Cancel | Request active | Stopped | Row "Stopped"; button enabled |
| Running | Network lost | `fetch` rejects | Offline | Offline notice; no verdict |
| Result | Clear | None | Empty | Everything cleared |

## 5. Data contracts

### 5.1 Extracted fields (`POST /api/extract` response)

```json
{
  "recipientName": "string, 2 to 120 characters, or null",
  "accountNumber": "string, exactly 10 digits, or null",
  "bankCode": "string, 3 digits, or null",
  "bankName": "string, or null",
  "amount": "string, decimal, or null",
  "currency": "NGN",
  "accountNumberMasked": "boolean, true if any digits are hidden",
  "source": "text | image"
}
```

- Missing fields are `null`. A missing `recipientName` makes the account check run as "Could not run". If `accountNumberMasked` is true, the account check does not run: the app asks the user to paste the full 10-digit number, using the approved message in `PAGE_COPY.md`.
- The extraction prompt returns `counterpartyName`, `bankName`, `accountNumber`, `accountNumberMasked`, `amount`, `currency`, `date`, `status` and `transactionNumber`. The route maps `counterpartyName` to `recipientName`, and looks up `bankCode` from `bankName` in `BANK_LIST.md`. If the bank cannot be matched, the app asks the user to choose it, using the approved message in `PAGE_COPY.md`.
- The response contains no screenshot content and no raw model output.

### 5.2 Account check (`POST /api/check/account` request and response)

```json
// request sent by the server to https://verification.didit.me/v3/bank/account-check/ with header x-api-key
{ "country": "NGA", "account": { "bank_code": "string", "account_number": "string" }, "holder": { "full_name": "string" } }

// request received by Cautio from the browser
{ "recipientName": "string", "accountNumber": "string", "bankCode": "string" }

// response
{ "result": "match | close_match | no_match | cannot_verify", "row": "Matched | Unclear | Failed | Could not run" }
```

The server calls the active provider with these values. In the build, ACCOUNT_CHECK_PROVIDER is `monnify` (sandbox). For live, it is `didit`. The Didit request body and endpoint are confirmed from Didit's documentation (Section 14).

### 5.3 Urgency check (`POST /api/check/urgency`)

```json
// request
{ "text": "string, up to 4000 characters" }

// response
{ "result": "none | present", "row": "Matched | Unclear" }
```

The rule list (for example "urgent", "send now", "last chance") lives in `lib/urgency.ts`. It is rule-based and calls no model.

### 5.4 Verdict (`lib/verdict.ts`, pure function)

```ts
type RowResult = "Matched" | "Unclear" | "Failed" | "Could not run" | "Stopped";
type Verdict = "Clear" | "Review" | "Stop";

function verdictFor(rows: RowResult[]): Verdict {
  if (rows.includes("Failed")) return "Stop";
  if (rows.some(r => r === "Unclear" || r === "Could not run")) return "Review";
  return "Clear";
}
```

A `Stopped` row (cancelled) produces no verdict. The check is incomplete and the screen shows no verdict until the user runs it again.

## 6. Integrations, permissions and privacy

| Integration | Purpose | Data sent | Data received | Auth | Failure behaviour |
|---|---|---|---|---|---|
| Groq vision (primary) | Read the four fields from a screenshot | Image, with zero retention on | Four fields | `GROQ_API_KEY` (server only) | Cloudflare is the optional alternative |
| Cloudflare Workers AI (optional alternative) | Same, if the Groq route is unavailable | Image | Four fields | `CLOUDFLARE_API_TOKEN` (server only) | Ask for pasted details |
| Monnify Name Enquiry (build, sandbox) | Confirm the account name | Account number, bank code | Account name, then Cautio maps it to a result | `MONNIFY_API_KEY`, `MONNIFY_SECRET_KEY` (server only) | One retry, then "Could not run" |
| Didit account check (live) | Confirm the account name | Name, account number, bank code | Match result | `DIDIT_API_KEY` (server only) | One retry, then "Could not run" |
| Vercel | Hosting | Pages and API traffic | None stored by the app | Vercel project | Platform default |

- **Permissions:** none requested from the browser. File input only, for the file the user chooses.
- **Data collected:** the four fields, only for the duration of a check.
- **Sensitive data handling:** the screenshot is read once, then deleted from server memory. The four fields are held in client memory until Clear or refresh. Nothing is written to disk or a database.
- **Retention and deletion:** nothing is kept after a check. The Groq and Cloudflare routes use zero data retention.
- **Analytics and cookies:** none.
- **External navigation:** none.
- **Secrets:** all keys live in Vercel environment variables and `.env.local`. `.env.local` is ignored by git.

## 7. Component and code organisation

| Module | Responsibility | Inputs | Outputs | State owner |
|---|---|---|---|---|
| `CheckForm` | Collects input, runs the three steps, cancels, clears | Text, file | Step results | Itself |
| `Ledger` | Displays rows and their settle animation | Step results | Rows | `CheckForm` |
| `Verdict` | Displays verdict word and reasons | Rows | Verdict | Derived |
| `Illustration` | img element for the supplied JPG in the empty-state slot | Running flag | img | None |
| `lib/verdict.ts` | Verdict rules | Rows | Verdict | Pure |
| `lib/didit.ts` | Didit request and result mapping (live) | Three values | Result | None |
| `lib/monnify.ts` | Monnify login, token cache, Name Enquiry and mapping (build) | Three values | Result | None |
| `lib/vision.ts` | Provider selection and fallback | Image | Fields | None |
| `lib/urgency.ts` | Pressure-language rules | Text | Result | None |

- **Reuse:** none. The app is small and has no shared component library.
- **Canvas, WebGL, media lifecycle:** none.
- **Form and validation owner:** `CheckForm` and `lib/fields.ts`.
- **Error boundary:** one boundary at the root layout, showing the approved upload message style text, "Something went wrong. Your details are kept, so try again." (approved at Gate 4).

## 8. Platform, accessibility and responsive behaviour

- **Platforms:** responsive web. Breakpoints and layout changes are defined in `FRONTEND_SPEC.md` Section 8.
- **Semantic structure:** as in `FRONTEND_SPEC.md` Section 9.
- **Live region:** the ledger is `aria-live="polite"`; the verdict is announced once.
- **Focus:** on check start, focus stays on the button. On verdict, focus does not move. Screen readers hear the verdict through the live region.
- **Text scale and zoom:** supported to 200%.

## 9. Visual and motion linkage

- **Identity fingerprint:** `FRONTEND_SPEC.md` Section 2.
- **Interaction signature:** the ledger, implemented by `Ledger` with the timings in `FRONTEND_SPEC.md` Section 7.
- **Shared selection contract:** none. The app has one check at a time.
- **Motion owner:** `Ledger` owns row animations. `Verdict` owns its own fade. `Illustration` owns its fade. Each clears its timers on unmount.
- **Exact class definitions:** `FRONTEND_SPEC.md` Section 4.
- **Visual assets:** `FRONTEND_SPEC.md` Section 11.

## 10. Dependencies and install plan

| Package or service | Category | Task | Why needed | Version | Scope and files changed |
|---|---|---|---|---|---|
| `next` | Runtime | App framework and route handlers | Gate 8 choice | Pinned at install | Project; `package.json`, `next.config.ts` |
| `react`, `react-dom` | Runtime | UI | Required by Next.js | Pinned at install | Project |
| `tailwindcss` | Build | Styling | Gate 8 choice | Pinned at install | Project; `app/globals.css` |
| `vitest` | Dev | Unit tests for verdict, Didit and Monnify mapping | Automated tests chosen at Gate 8 | Pinned at install | Dev dependency; `vitest.config.ts` |
| `@playwright/test` | Dev | Browser tests for the check flow | Automated tests chosen at Gate 8 | Pinned at install | Dev dependency; `playwright.config.ts` |
| Instrument Sans | Font | Text | Gate 6 choice | Current release | `public/fonts`; SIL Open Font License 1.1, confirmed |
| IBM Plex Mono | Font | Numbers and ledger | Gate 6 choice | Current release | `public/fonts`; SIL Open Font License 1.1, confirmed; unmodified, under its reserved name |
| Monnify Name Enquiry | External service | Account name check in the build (sandbox, free) | Gate 8 decision | Live docs | Sandbox account and keys at app.monnify.com; not used live |
| Didit, Identity verification product (bank account check) | External service | Account name check, live | Gate 1 choice | Live docs | Account; live key after a top-up |
| Groq | External service | Primary vision provider | Gate 8 choice | Preview model | Account; ZDR on |
| Cloudflare Workers AI | External service | Optional alternative vision provider | Gate 8 choice | Live docs | Account; Meta licence agreed once |
| Vercel | Hosting | Deployment | Gate 8 choice | Free plan | Project; environment variables |

**Not installed, and why:** an icon package (the only graphic is a supplied image), a motion library (CSS keyframes are enough), Figma MCP and Blender MCP (the illustration is hand-coded), a database (nothing is stored), an analytics package (none is wanted).

## 11. Loading, failure and lifecycle

| Resource or operation | Loading | Timeout and error | Fallback | Retry and cleanup |
|---|---|---|---|---|
| Fonts | `next/font` loading, `font-display: swap` | Falls back to system sans and mono | System fonts | None |
| Extraction (`/api/extract`) | Row 1 pending | 20 seconds, then error | Upload message or "Paste the payment details" | No automatic retry; user presses again |
| Account name check (Monnify in the build, Didit live) | Row 2 pending | 15 seconds, then "cannot_verify" | One retry, then "Could not run" | Retry once |
| Urgency check | Row 3 pending | 2 seconds (local rules) | None needed | None |
| Offline | Detected before a check and on fetch failure | Immediate | Offline notice, input kept | User reconnects and presses again |
| Cancel | Immediate | None | None | Aborts active request; clears timers |
| Unmount or route change mid-check | None | None | None | Aborts request, clears timers and animations |
| Grain tile | Preloaded with the page | Missing: plain paper | Plain paper | None |

- **Stale responses:** each check has an identifier. A response from an older check is ignored when a newer check has started.
- **Screenshot deletion:** on the server, the image buffer is released once the four fields are returned. No file is written.

## 12. Implementation sequence

| Order | Milestone | Prerequisite | User-visible result | Dependency needed |
|---|---|---|---|---|
| 1 | Repository, Next.js, Tailwind, tokens, fonts | Repository created | Empty page with headline and header | `next`, `tailwindcss`, fonts |
| 2 | Input panel, button, illustration slot | 1 | Full empty state as specified | None |
| 3 | Ledger and verdict with fixed sample data | 2 | Sample verdicts render with timings | None |
| 4 | `lib/verdict.ts` and unit tests | 3 | Verdict rules verified | `vitest` |
| 5 | `/api/extract` for pasted text | 4 | Pasted text yields fields | None |
| 6 | `/api/extract` for screenshots (Groq; Cloudflare only if used) | 5 | Screenshots yield fields | Groq key |
| 7 | `/api/check/account` against the Monnify sandbox | 5 | Account row shows sandbox results | Monnify sandbox keys |
| 8 | `/api/check/urgency` | 5 | Urgency row shows | None |
| 9 | Error, offline, cancel, clear, retry | 7 and 8 | All error states behave as specified | None |
| 10 | `/how-it-works` and `/privacy` | Copy approved | Static pages | None |
| 11 | Set ACCOUNT_CHECK_PROVIDER to `didit`, then run one live check | 7 | Live account result | Didit live key after a top-up (user step) |
| 12 | Playwright tests, manual checks on phone and desktop | 9 and 10 | Tests pass; manual checks recorded | `@playwright/test` |
| 13 | Deployment to Vercel | 12 | Live URL | Vercel project |

## 13. Acceptance criteria

- [ ] Each route renders and refreshes to its own content.
- [ ] Each step of the check runs in order and settles its row.
- [ ] The verdict rules are covered by unit tests for every combination of rows.
- [ ] Didit mapping is covered by unit tests for all four results.
- [ ] Cancel, offline, clear and retry behave as specified in `FRONTEND_SPEC.md` Section 7.
- [ ] The screenshot is not written to disk, and no database is used.
- [ ] Keys are absent from client code. Verified by searching the build output.
- [ ] Browser tests cover the empty, running, Clear, Review, Stop and cancel states.
- [ ] Manual checks on phone and desktop are recorded.
- [ ] The live Didit check returns a real result.

## 14. Open questions and handoff

- **Blocking questions:** none. Post-build checks are listed in `FRONTEND_SPEC.md` Section 13.
- **Qwen:** tested on an OPay bank alert with the revised prompt: all 9 fields correct. The bank dropdown uses `BANK_LIST.md` (374 banks, Monnify codes).
- **Confirmed in sandbox tests:** the Monnify v2 Name Enquiry returned the correct account name for an OPay account and for a UBA account.
- **Monnify build flow:** POST `https://sandbox.monnify.com/api/v1/auth/login` with Basic auth (`apiKey:secretKey`); the token is in `responseBody.accessToken`. Cache the token until it expires, and log in again once if a call returns 401. Then GET `https://sandbox.monnify.com/api/v2/disbursements/account/validate?accountNumber=...&bankCode=...` with `Authorization: Bearer <token>`. The name is in `responseBody.accountName`.
- **Monnify mapping (Cautio's own rule):** normalise both names by uppercasing, collapsing spaces and removing punctuation. `match` when the names are equal; `close_match` when at least one typed word of two or more letters appears in the returned name; `no_match` when none does; `cannot_verify` when the call fails or no name is returned.
- **Confirmed from Didit's docs:** endpoint `POST https://verification.didit.me/v3/bank/account-check/`, header `x-api-key`, body with `country` (`NGA`), `account` (`bank_code`, `account_number`) and `holder.full_name`. Each answered check is billed once; error responses are not billed; the endpoint shares a limit of 300 requests per minute per key.
- **Build result (18 December 2026):** built and live at https://cautio-nine.vercel.app. Groq image extraction, Monnify sandbox Name Enquiry and the production routes were verified. The Didit account check requires the 6-digit NIP bank code and a funded account; it returned `402` (not enough credits) on the supplied key, with the top-up at https://business.didit.me left to the user.
- **Remaining:** library versions are pinned at install.
- **Deferred scope:** accounts, history, notifications, other languages.
- **Research sources and dates:** Groq vision documentation; Groq data controls; Cloudflare Workers AI data usage and model page; Didit bank verification docs; Didit pricing feed. Dates are the dates each page was read during Gates 8 and 9.
- **User approval status:** approved at Gate 9. Updated afterwards for the Monnify build route and the Didit live route, both approved by the user.
- **Next action:** the build agent starts the implementation sequence in Section 12.
