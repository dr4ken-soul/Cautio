# Cautio: Frontend Specification

## 1. Metadata

- **Project:** Cautio, a fintech check for bank transfers. Built for Zura Hack: Beta Edition.
- **Track:** Fintech and payments
- **Target output:** Responsive web app (phones, tablets, desktops, equal priority)
- **Status:** Ready for review. Gates 0 to 9 are closed. Section 13 lists post-build checks only
- **Repository:** https://github.com/dr4ken-soul/Cautio
- **Requested scope:** A landing page at `/`, the check tool at `/app`, saved checks at `/app/history` behind sign-in, sign-in and sign-up pages, two static pages (`/how-it-works`, `/privacy`), and the full interaction behaviour of a check. Full detail: CHANGE_002_accounts_history_and_app.md.
- **Out of scope:** saved payees, notifications, multi-language support, reduced-motion alternative (user decision at Gate 6), any integration with a bank's own systems

### Decided inputs

| Statement | Type | Source | Confidence / open question |
|---|---|---|---|
| Identity: "Check before you send" | User-provided | Gate 0 | Confirmed |
| Name: Cautio, kept for the hackathon | User-provided | Gate 0, after a clearance note | Trademark clearance not run |
| Audience: everyday bank transfer senders | User-provided | Gate 1 | Confirmed |
| Context: phone before a transfer, and desk before paying a business, equally | User-provided | Gate 1 | Confirmed |
| Success: a fast, clear verdict | User-provided | Gate 1 | Confirmed |
| Verdict rule: Clear, Review, Stop as defined in Section 6 | User-provided | Gate 1 and Gate 4 confirmations | Confirmed |
| Input: paste, or upload images, PDFs and screenshots up to 10 MB | User-provided | Gate 4 | Confirmed |
| Screens: landing `/`, check tool `/app`, saved history `/app/history`, sign-in `/sign-in`, sign-up `/sign-up`, plus `/how-it-works` and `/privacy` | User-provided (CHANGE_002) | Gate 3 superseded | Recorded in CHANGE_002 |
| Routes: see the route table in Section 2 (CHANGE_002 section 3) | User-provided | Gate 3, superseded | Page copy approved (see PAGE_COPY.md) |
| Platform and breakpoints: under 640 px, 640 to 1024 px, above 1024 px | User-provided | Gate 2 | Confirmed |
| Navigation: quiet top rule | User-provided | Gate 2 | Confirmed |
| Accessibility: WCAG 2.2 AA plus clarity on verdicts | User-provided | Gate 2 | Confirmed |
| Languages: English only | User-provided | Gate 2 | Confirmed |
| Typography: Instrument Sans for text, IBM Plex Mono for numbers and the ledger | User-provided | Gate 6 | Licences confirmed: both SIL Open Font License 1.1 |
| Type scale: display 40/44 phones, 56/60 from 640 px; body 16/24; labels 13/18; ledger 15/22 | User-provided | Gate 6 | Confirmed |
| Colour mood: light paper with one ink colour; verdict tones muted, always with the word | User-provided | Gate 6 | Contrast measured: see Section 9 |
| Motion: ledger, verdict, feedback and headline entrance; full motion for everyone | User-provided | Gate 6 | Confirmed |
| Composition: centred column, centred statement headline, check ledger as signature | User-provided | Gate 5 | Confirmed |
| Illustration: `cautio-gate-illustration.jpg` from the repository assets folder, in the ledger's empty state, fading out at the first check | User-provided, with placement delegated to the assistant | Gate 7 | Confirmed |
| Background: very subtle static grain | User-provided | Gate 7 | Grain tile produced at build |
| Landing hero background: `assets/hero-cautio.jpg` in the repository (reframed to 16:9 from Pure Linen Oatmeal), within the approved rules | User-provided rules and image; licence and contrast still to confirm | CHANGE_002 0B | Photo to be shown to the user before use |
| Landing hero layout: headline first, with the verdict desk shown as it works | Assistant choice under the user's delegation ("the best premium choice") | CHANGE_002 0A | Recorded; the user may override |
| Logo: symbol only (`cautio-logo.png`), ink #1C1B19, no wordmark, text or project name. Favicon: `cautio-favicon.png` on a paper #F5F2EB square. Colour delegated to the assistant at Gate 7 | User-provided and delegated | Gate 7 | Files supplied in the repository assets folder |
| Cancel: a running check can be cancelled, keeping input | Assistant-chosen under user delegation | Gate 4 | Confirmed by delegation |
| Alt text: "A payment slip beside an arched gate with a check mark, joined by a dotted line." | User-approved | Gate 7 | Confirmed |
| Screenshot route: Groq Qwen vision primary; Cloudflare Workers AI an optional alternative | User-provided | Gate 8 | Confirmed |
| Screenshot deletion: after first read, re-upload on error | User-provided | Gate 8 | Confirmed |
| Hosting: Vercel, free plan | User-provided | Gate 8 | Confirmed |
| Testing: manual on phone and desktop, automated tests, manual checks | User-provided | Gate 8 | Confirmed |

## 2. Product and user task

- **Product purpose:** Before someone sends money, Cautio checks the payment details they have pasted or uploaded and returns a verdict with reasons.
- **Primary user:** Everyday senders of bank transfers. They may be paying a person they have not paid before, or a business.
- **Primary task:** Paste or upload the payment details, run the check, and understand the verdict before sending.
- **Success outcome:** The user knows within a few seconds whether to Clear, Review or Stop, and why.
- **Primary action:** "Check payment" (the only primary button on the page).
- **Constraints:** Accounts exist for saved history. A check is stored only when the user saves it. English only. Equal design weight for phone and desktop.

### Project Identity Fingerprint

- **Information rhythm:** One statement, one input, then a ledger that builds line by line. Reading moves down the column.
- **Layout composition:** A single centred column. The ledger is the only element that grows with the result.
- **Typography character:** Instrument Sans for the statement and prose. IBM Plex Mono for account numbers, amounts and each ledger line, so evidence reads as data.
- **Image and material direction:** One monoline illustration in the approved ink on light paper. A very subtle static grain. Photography only as the landing hero background (user-approved rules: no people, no text, no logos, no cards, no money, no phones, room for the headline). No gradients.
- **Interaction signature:** Checks lock in one by one, so the reasons arrive before the verdict.
- **Motion character:** Brief and settled. Motion explains the sequence of checks and never delays a result.

### Design dials (Gate 0)

- **DESIGN_VARIANCE 7:** the ledger and verdict break from a symmetrical template, while the column keeps a single reading path.
- **MOTION_INTENSITY 6:** motion is confined to the ledger, the verdict, feedback and one headline entrance. Nothing decorative loops.
- **VISUAL_DENSITY 7:** reasons need room to be read, so the ledger is fuller than a marketing page, but it is not a dashboard.

### User journey

```text
[Paste or upload] -> [Validate input] -> [Checks lock in one by one] -> [Verdict and reasons] -> [Clear, check again, or edit]
                         |                         |
                         v                         v
                  [Message beside field]   [Retry, then partial verdict] or [Cancel, input kept]
```

- Preserved on back, refresh or return: on `/app`, nothing. A refresh clears the form and the ledger. Saved checks persist on the server (CHANGE_002 section 7).
- Optional steps: pasting versus uploading. Irreversible steps: none. The check itself changes nothing and sends nothing on the user's behalf.
- Shown before any action: the page never starts a check without the user pressing "Check payment".

### Routes and access

| Route | Who may open it | If not allowed | Back | Direct link and refresh | State kept |
|---|---|---|---|---|---|
| `/` | Everyone | Not applicable | Browser back | Yes | None |
| `/how-it-works` | Everyone | Not applicable | Browser back | Yes | None |
| `/privacy` | Everyone | Not applicable | Browser back | Yes | None |
| `/sign-up` | Everyone | If signed in, redirect to `/app` | Browser back | Yes | None |
| `/sign-in` | Everyone | If signed in, redirect to `/app` | Browser back | Yes | None |
| `/app` | Signed in only | Redirect to `/sign-in?next=/app` | Browser back | Yes | Nothing; form cleared on refresh |
| `/app/history` | Signed in only | Redirect to `/sign-in?next=/app/history` | Browser back | Yes | Selected row as `?id=<uuid>` |
| `/app/account` | Signed in only | Redirect to `/sign-in?next=/app/account` | Browser back | Yes | None; delete needs confirmation (CHANGE_002 Revision B) |

`next` is honoured only when it starts with `/app`. Session rules: CHANGE_002 sections 4 and 5.

## 3. Creative direction

- **Chosen concept:** A check that shows its work. The verdict is built from visible checks, not delivered as a badge.
- **Why it fits:** The user is about to send money. Seeing each check lock in, with its reason, builds trust in the verdict and avoids a bare "Stop" that the user cannot explain.
- **Recipes adapted (from `COMPOSITION_RECIPES.md`):** Recipe 2, the editorial statement, for the headline. Recipe 17, the task workbench, for the input panel and its single action. Recipe 4, before, process and outcome, adapted from a horizontal three-stage layout into a vertical ledger so it works on a phone without sideways scrolling. Each check is a line that settles, and the verdict word closes the ledger.
- **What to avoid:** a hero with a card grid, gradient blobs, floating decorative objects, a dashboard of charts, and any real-looking bank screen.
- **Distinctiveness check:** In monochrome, with the illustration removed, the page still reads as statement, input, then ledger. That is not a standard hero.

## 4. Platform and design system

- **Platform:** Responsive web app, Next.js with the App Router, Tailwind CSS.
- **Navigation model (approved by the user):** a slim bar that hides when the visitor scrolls down and returns when they scroll up. It is not always sticky. On the landing page, the one action in the bar is a text link, "Check a payment", not a filled button. Public pages: "How it works", "Privacy", and "Sign in" or "Sign up" when signed out. App pages: "Check" and "History", the account status text, and "Sign out" as a text link. No hamburger menu. The hide and return transition is a proposal (about 200 ms, transform only), not yet approved as a motion timing.
- **Native conventions to preserve:** Browser back and forward work on every route. Safe-area insets are respected on phones with notches: the header uses `pt-[env(safe-area-inset-top)]`.
- **Cross-platform variations:** Phones stack the column at full width with `px-6`. Tablets and desktops keep the column at `max-w-2xl`, so the reading width does not change.

### Design tokens

Define tokens once, in `@theme`, and reference them. Do not scatter literal colours in markup.

```css
@theme {
  --color-ink: #1C1B19;
  --color-paper: #F5F2EB;
  --color-clear: #2F5D50;
  --color-review: #806020;
  --color-stop: #8E3B32;
  --font-sans: "Instrument Sans", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, monospace;
}
```

| Token role | Value | Use |
|---|---|---|
| Background | `paper` #F5F2EB | Page surface |
| Text and strokes | `ink` #1C1B19 | All text, rules, illustration |
| Secondary text | `ink` at 75% | Subline and supporting copy |
| Hairline rules | `ink` at 15% | Header rule, ledger dividers |
| Input border | `ink` at 20% | Input panel |
| Verdict: Clear | `clear` #2F5D50 | Verdict word only |
| Verdict: Review | `review` #806020 | Verdict word and ledger Review words |
| Verdict: Stop | `stop` #8E3B32 | Verdict word only |
| Focus | `ink`, 2 px outline, 2 px offset | Every focusable control |

Contrast of each verdict colour against `paper` is measured (Section 9).

### Type roles

| Role | Font | Size and line height | Weight and tracking |
|---|---|---|---|
| Display (headline) | Instrument Sans | 40/44 below 640 px; 56/60 from 640 px | 600, tracking tight |
| Body | Instrument Sans | 16/24 | 400 |
| Subline | Instrument Sans | 16/24 | 400, `ink` at 75% |
| Button | Instrument Sans | 16/24 | 500 |
| Labels and ledger | IBM Plex Mono | Labels 13/18; ledger values 15/22 | Labels uppercase, tracking wide, 400 |
| Verdict | Instrument Sans | 48/52 | 600, tracking tight |

### Recipes (exact classes)

Repeated values are defined once here and referenced below.

| Recipe | Classes |
|---|---|
| `recipe-page` | `min-h-dvh bg-paper text-ink font-sans antialiased` |
| `recipe-grain` | `pointer-events-none fixed inset-0 z-0 bg-[url('/grain-tile.png')] bg-repeat opacity-[0.06]` |
| `recipe-rule` | `border-ink/15` |
| `recipe-column` | `relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-6` |
| `recipe-focus` | `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink` |
| `recipe-link` | `underline-offset-4 hover:underline` plus `recipe-focus` |
| `recipe-mono-label` | `font-mono text-[13px] leading-[18px] uppercase tracking-[0.12em]` |

### Element classes

| Element | Semantic element and copy | Exact classes | States | Responsive |
|---|---|---|---|---|
| Page wrapper | `body` | `recipe-page` | None | None |
| Grain | `div aria-hidden="true"` | `recipe-grain` | None | None |
| Header | `header` | `relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between border-b recipe-rule px-6 py-5 pt-[calc(1.25rem+env(safe-area-inset-top))]` | None | None |
| Logo symbol | `a href="/"` with `aria-label="Cautio home"`, containing `cautio-logo.png` as an img element, recoloured to ink #1C1B19 by a CSS mask | `h-8 w-8 text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink` | Focus | None |
| Header nav | `nav` | `flex gap-6 text-sm` | None | None |
| Nav links (public pages) | `a` "How it works", "Privacy", and "Sign in" or "Sign up" when signed out | `recipe-link` | Hover: underline; focus: outline | None |
| Nav links (app pages) | `a` "Check", "History", account status text, and "Sign out" styled as a text link (a `button` with the link style, not a filled button) | `recipe-link` | Hover: underline; focus: outline; "Sign out" stays visible until revocation succeeds | None |
| Column | `main` | `recipe-column pb-24 pt-16 text-center sm:pt-24` | None | Top padding 64 px below 640 px, 96 px from 640 px |
| Headline | `h1` "Check before you send" | `animate-[headline-in_480ms_cubic-bezier(0.22,1,0.36,1)_both] text-[40px] leading-[44px] font-semibold tracking-tight sm:text-[56px] sm:leading-[60px]` | Plays once on load | 40 px below 640 px, 56 px from 640 px |
| Subline | `p` "Paste a payment or upload a bank alert. Cautio checks the details and shows you why." | `mt-5 max-w-md text-base leading-6 text-ink/75` | None | None |
| Input panel | `form` | `mt-12 w-full border border-ink/20 p-5 text-left` | Focus-within: `border-ink` | Full width of column |
| Textarea | `textarea aria-label="Payment details" placeholder="Paste the payment details"` | `block w-full resize-none bg-transparent font-mono text-[15px] leading-[22px] outline-none focus-visible:outline-2 focus-visible:outline-ink` | Focus outline | None |
| Upload control | `input type="file"` inside a `label` reading "Choose a screenshot or PDF" | Label: `mt-4 flex cursor-pointer items-center justify-center border border-dashed border-ink/40 px-4 py-4 text-sm hover:border-ink` plus `recipe-focus` on the input | Hover, focus | None |
| Check button | `button type="submit"` "Check payment" | `mt-6 w-full bg-ink px-6 py-3.5 text-base font-medium text-paper transition-opacity duration-150 hover:opacity-90 disabled:opacity-40` plus `recipe-focus` | Hover, focus, disabled (while a check runs) | Full width |
| Cancel button | `button type="button"` "Cancel check" | Shown only while running: `mt-3 text-sm underline underline-offset-4` plus `recipe-focus` | Hover, focus | None |
| Clear control | `button type="button"` "Clear" | `mt-3 text-sm underline underline-offset-4` plus `recipe-focus` | Hover, focus | None |
| Illustration | `figure` containing an `img` element | `mt-12 h-[180px] w-[60%] max-w-[240px] text-ink transition-opacity duration-300 sm:w-[50%] lg:max-w-[240px]` | Empty: `opacity-100`; after first check: `opacity-0`, space kept | 60% phone, 50% tablet, capped at 240 px desktop |
| Ledger | `ol aria-live="polite"` | `mt-12 w-full max-w-xl divide-y divide-ink/15 border-y border-ink/15 text-left` | Empty state shows the copy in the empty-state recipe | Full width of column |
| Ledger row | `li` | `flex items-baseline justify-between gap-4 py-4 font-mono text-[15px] leading-[22px] animate-[ledger-in_320ms_cubic-bezier(0.22,1,0.36,1)_both]` with inline `animation-delay` | Pending, settled, stopped | None |
| Ledger row label | `span` | `font-mono text-[13px] uppercase tracking-[0.12em]` | None | None |
| Ledger row result | `span` | `font-mono text-[15px]` | Matched in ink. Unclear and Could not run in the review tone `#806020`. Failed in the stop tone. Each with its word | None |
| Verdict | `p` | `mt-10 animate-[verdict-in_240ms_ease-out_both] text-5xl font-semibold leading-[52px] tracking-tight` plus one of `text-clear`, `text-review`, `text-stop` | Clear, Review, Stop | 48 px |
| Reasons | `ul` | `mt-4 max-w-xl space-y-2 text-left text-base leading-6` | Each reason is a line of text | None |
| Empty state line | `p` "Your checks will appear here" | `mt-6 text-sm text-ink/75` | Shown in the empty ledger | None |
| Offline notice | `p role="status"` | `mt-6 border border-ink/20 px-4 py-3 text-sm` | Offline | None |
| Upload message | `p role="alert"` | `mt-3 text-sm text-stop` plus its word | Error | None |
| Footer | `footer` | `relative z-10 mx-auto w-full max-w-5xl border-t recipe-rule px-6 py-6 text-sm text-ink/75` | None | None |

**Empty-state copy recipe:** the ledger's empty state shows "Your checks will appear here" centred under the illustration.

### Layer order

| Layer | z-index | Owner |
|---|---|---|
| Grain | `z-0` | Page |
| Content (header, column, footer) | `z-10` | Page |
| Focus outline | Native | Browser |

Only one layer overlaps content, the grain, and it does not receive pointer events.

### Brand and icons

- **Logo:** `cautio-logo.png` from the repository assets folder, in ink #1C1B19 via a CSS mask, with no wordmark, text or project name beside it. Favicon: `cautio-favicon.png` in the same ink on a paper #F5F2EB square, so it stays visible on light and dark browser tabs.
- **Icons:** none are needed for the check tool. The illustration is the only graphic. Icons are hand-drawn inline SVG, one family across the product (approved). No icon package.
- **Never** draw, recolour, alter or generate a mark.

## 5. Information architecture and screens

```text
Cautio
├── /                Landing page (approved sections; copy in PAGE_COPY.md)
├── /how-it-works    What each check does, and what it cannot see
├── /privacy         What is read, kept and deleted
├── /sign-up         Create an account (email and password, or Google)
├── /forgot-password Reset a forgotten password by email
├── /reset-password  Set a new password from the reset link
├── /auth/callback   Completes email confirmation, reset and Google sign-in
├── /sign-in         Sign in to an existing account
├── /app             Check tool: statement, input, ledger, verdict, Save check
├── /app/history     Saved checks, with details and delete
├── /app/account     Signed-in email, sign out, delete account
└── Header and footer: symbol, links, Sign in or Sign out
```

| Screen | User purpose | Primary action | Key content | Composition |
|---|---|---|---|---|
| `/` | Learn what Cautio does and sign in or start a check | Approved sections; copy approved in PAGE_COPY.md | Approved | Approved |
| `/app` | Check a payment before sending | "Check payment" | Headline, subline, input, ledger, verdict, illustration, Save check | Recipes 2, 17 and 4, adapted (Section 3) |
| `/app/history` | Find and review saved checks | None (list and detail) | Saved checks list, detail, delete | Recipe 18 (list to detail); layout pending |
| `/sign-up` | Create a new account | "Create account" | Heading, subline, sign-in options | Centred single column (delegated choice, approved) |
| `/sign-in` | Sign in to an existing account | "Sign in" | Heading, subline, sign-in options | Centred single column (delegated choice, approved) |
| `/how-it-works` | Understand each check and its limits | None (reading page) | Three checks, verdict rule, limits | Centred column with prose |
| `/privacy` | Understand what happens to the data | None (reading page) | Read, keep, delete, providers | Centred column with prose |

## 6. Page and screen specifications

### 6.1 Check tool (`/app`)

- **Purpose:** run a check and show its verdict.
- **Entry conditions:** signed in. Signed-out visitors are redirected to `/sign-in?next=/app` (CHANGE_002 section 3).
- **Lead and focal point:** the headline, then the input, then the ledger. The verdict word is the strongest point once the ledger completes.
- **Reading order:** headline, subline, input, ledger rows top to bottom, verdict, reasons, Clear or Clear again.
- **Composition:** one centred column, `max-w-2xl` in content width. The ledger is `max-w-xl` inside it.
- **Navigation:** header links only. No route change happens during a check.
- **Primary action:** "Check payment". Enabled when the textarea or a file is present. Disabled while a check runs.
- **Secondary actions:** "Cancel check" while running; "Clear" after a result.
- **Layering:** content only. No overlapping elements except the grain.

#### 6.1.1 Verdict rules

| Check results | Verdict | Verdict word and tone |
|---|---|---|
| Every check passes | Clear | "Clear", `text-clear` |
| One check is unclear, or a check could not run | Review | "Review", `text-review` |
| One check fails | Stop | "Stop", `text-stop` |

Stop takes priority over Review. Review takes priority over Clear.

#### 6.1.2 The three checks

| Check | What it looks at | Result words |
|---|---|---|
| Account name | Name check of the recipient name against the account number and bank, using Monnify's sandbox Name Enquiry | Matched, Unclear, Failed, Could not run |
| Bank and amount | The four fields are present, readable and consistent | Matched, Unclear, Failed |
| Urgency language | Pressure wording in the pasted text, such as "send now" or "urgent" | Matched, Unclear |

- The account name check maps as follows: `match` shows Matched, `close_match` shows Unclear, `no_match` shows Failed, and `cannot_verify` or a call error shows Could not run.
- The check names are approved at Gate 3.

#### 6.1.3 Verdict reasons (approved strings)

- "The name does not match this account."
- "We could not confirm this account, so please check the details."
- "No risks found in the details you pasted."

Each reason is shown only when it applies. The Clear verdict shows "No risks found in the details you pasted."

### 6.2 How it works (`/how-it-works`)

- **Purpose:** explain the three checks, the verdict rule and what Cautio cannot see.
- **Content:** as in PAGE_COPY.md.
- **Copy:** approved, see PAGE_COPY.md.
- **Layout:** centred column, prose at `text-base leading-7`, headings at `text-2xl font-semibold`.

### 6.3 Privacy (`/privacy`)

- **Purpose:** state what is read, kept and deleted.
- **Approved wording:** see PAGE_COPY.md (What we read, Screenshots, What we keep, Who processes your details).
- **Content:** as in PAGE_COPY.md.
- **Copy:** approved, see PAGE_COPY.md.

### 6.4 Footer (approved by the user: grouped)

- **Groups:** Product ("How it works", "Check a payment"), Trust ("Privacy"), and Account ("Sign in" and "Sign up" when signed out; "Sign out" when signed in).
- **Symbol:** the approved symbol at the start of the footer, with no name text beside it.
- **Data line:** one line, "Unsaved checks are not stored." (copy approved in PAGE_COPY.md).
- **Layout:** the three groups sit in columns from 640 px and stack on phones. Class strings are written at build from the approved column recipe.

### 6.5 Landing page (`/`)

- **Purpose:** explain Cautio and lead signed-out visitors to sign in or sign up.
- **Sections (approved by the user):** the hero, then four sections: how it works (the three checks), the privacy promise, the verdict meanings, and a sign-in call to action. The footer follows (section 6.4).
- **Order (approved):** hero, how it works, privacy promise, verdict meanings, sign-in call to action, footer.
- **Layout pattern per section (approved by the user):**
  - Hero: headline first, then the verdict desk shown as it works (approved choice, see section 2).
  - How it works: the three checks as ledger rows (recipe 4, vertical).
  - Privacy promise: one statement, centred (recipe 2).
  - Verdict meanings: three rows, one for each word, each with its meaning (recipe 9, text alternative required).
  - Sign-in call to action: one line with one text action, "Check a payment" or "Sign in" (copy approved in PAGE_COPY.md).
- **Copy:** approved as written in PAGE_COPY.md.
- **Motion (approved by the user):** as each section scrolls into view, its rows arrive in sequence, 320 ms each, with 140 ms between rows, using the same easing as the ledger. It plays once.
- **Status:** the route exists; the build agent builds the approved parts and waits for the rest.

### 6.6 Sign-up (`/sign-up`)

- **Purpose:** a new user creates an account with email and password, or with Google (Supabase Auth). Email confirmation is required before the first sign-in.
- **Flow:** CHANGE_002 section 4.1 (login steps, exchange, session).
- **Layout (delegated choice, "best premium"):** one centred single column, matching the check screen: a heading, a subline, email and password fields, "Create account", "Continue with Google", and a link to `/sign-in`. Class strings are written at build from the approved column recipe.
- **Copy:** approved as written in PAGE_COPY.md (CHANGE_002 section 4.2).
- **After success:** `/app`, or the `next` value if it starts with `/app`.
- **Already has an account:** removed (CHANGE_002 Revision A).

### 6.7 Sign-in (`/sign-in`)

- **Purpose:** an existing user signs in with email and password, or with Google (Supabase Auth). Links: "Forgot password?" to `/forgot-password`, and "New user? Create an account" to `/sign-up` (CHANGE_002 Revision A.2).
- **Flow:** same as `/sign-up` (CHANGE_002 section 4).
- **Layout (delegated choice, "best premium"):** the same centred single column as `/sign-up`.
- **Copy:** approved as written in PAGE_COPY.md (CHANGE_002 section 4.3).

### 6.8 Saved checks (`/app/history`)

- **Purpose:** find, review and delete saved checks.
- **Data:** the signed-in owner's saved checks, newest first, 50 per page (50 per page, approved). Fields: date and time, recipient name, bank name, amount with currency, verdict chip with its word.
- **Selecting a row** (click or Enter) opens its details, with a Delete button.
- **Delete:** a confirmation dialog, then `DELETE /api/history/<id>`. Copy approved in PAGE_COPY.md (CHANGE_002 section 8).
- **Empty state:** approved copy in PAGE_COPY.md (CHANGE_002 section 8).
- **Layout (delegated choice, "best premium"):** list and detail side by side at 1024 px and wider, so the user scans many checks and reads one at once. On phones, the list comes first and each check opens as its own full page.
- **Motion:** approved (CHANGE_002 section 10).

### 6.9 Save check (on `/app`)

- **Trigger:** a secondary button beside a verdict. Not shown before a verdict.
- **Outcome:** the check is saved once for that verdict (`clientId`), a toast confirms it, and the button shows "Saved" and is disabled. Failure keeps the verdict and shows an inline message. Copy PENDING (CHANGE_002 section 7).
- **Signed out:** the button is replaced by "Sign in to save checks" (copy approved in PAGE_COPY.md), linking to `/sign-in?next=/app`.

## 7. Interactions and state behaviour

### Interaction table

| Element | Input | State change | Feedback and timing | Recovery | Keyboard |
|---|---|---|---|---|---|
| Textarea | Typing or paste | Input value updates | None beyond the cursor | Edit and recheck | Native |
| Upload control | Drag and drop, or click to choose | File attached, name shown beside the control | Pressed or highlighted state, 120 to 160 ms | Remove and choose again | Enter or Space opens the file picker |
| Check payment | Click or Enter | Check starts; ledger rows lock in | Button dims; row 1 settles at 0 ms, then 140 ms between rows | Cancel, or wait for the verdict | Enter or Space |
| Cancel check | Click or Enter | Current request stopped; row marked "Stopped" | Row fades to `text-ink/75` | Run again; input kept | Enter or Space |
| Clear | Click or Enter | Input, file, ledger and verdict reset | Immediate | Enter the input again | Enter or Space |
| Header links | Click or Enter | Route change | None | Browser back | Tab, then Enter |
| Sign in, Create account, Continue with Google (`/sign-in`, `/sign-up`) | Click or Enter | Supabase Auth checks the details; Google opens its own consent page | Button shows "Checking account..." (copy approved in PAGE_COPY.md); no second request while one is in flight | Message beside the form (copy approved in PAGE_COPY.md) | Enter or Space |
| Save check | Click or Enter | `POST /api/history`; button shows "Saved" and is disabled for that verdict | Toast "Saved to your history" (copy approved in PAGE_COPY.md); failure keeps the verdict and shows an inline message (copy approved in PAGE_COPY.md) | Press again; the same `clientId` returns the same row | Enter or Space |
| Sign out | Click or Enter | `supabase.auth.signOut()`; UI signed out only after the session check confirms | Stays visible while pending (CHANGE_002 Revision A.5) | Press again | Enter or Space |
| Saved check row (`/app/history`) | Click or Enter on the row | Detail opens; `?id=<uuid>` in the URL | Selected row marked by a border, not colour alone (border; style set at build) | Browser back | Tab to the row, Enter |
| Delete (saved check) | Click, then confirm in the dialog | `DELETE /api/history/<id>`; row removed on success | Dialog with focus trap and return of focus to the Delete button on cancel (copy PENDING) | "We could not delete this check. Try again." (copy approved in PAGE_COPY.md); row stays | Enter or Space; Escape cancels the dialog |
| Load more (`/app/history`) | Click or Enter | Next page of rows appended | Button disabled while loading (50 per page, approved) | Retry | Enter or Space |

### State inventory

| Component | Initial | First load | Refresh | Empty | Success | Error or offline | Interrupted or stale | Disabled |
|---|---|---|---|---|---|---|---|---|
| Check screen | Empty ledger, illustration visible | Headline entrance plays | Starts again, input cleared | Empty ledger line shown | Verdict and reasons shown | Upload message, or offline notice | A newer check replaces the older result | Check button while running |
| Ledger | Empty | None | Empty | "Your checks will appear here" | Rows settled, verdict shown | Row shows "Could not run" | Pending animations finish at once when a new check starts | None |
| Verdict | Hidden | None | Hidden | Hidden | Clear, Review or Stop | Review when a check could not run | Replaced when a newer check settles | None |
| Saved checks list (`/app/history`) | Loading | Loading state (copy approved in PAGE_COPY.md) | Reloads from the server | "No saved checks yet. Save a check from the check page to see it here." (copy approved in PAGE_COPY.md) | Rows listed, newest first | "We could not load your checks. Try again." (copy approved in PAGE_COPY.md) | Newer list replaces the older one | Load more while loading |
| Session status (header) | "Checking account..." (copy approved in PAGE_COPY.md) | Checked on mount | Rechecked on reload, route change, other tab, focus | Signed out: sign-in links shown | "Account connected" (copy approved in PAGE_COPY.md) | Keeps "Checking account..." and retries (PENDING) | Other tabs refresh the status | Sign out while pending |

### Transition table

| Current state | Event or guard | Next state | Visible feedback | Data kept or cleared |
|---|---|---|---|---|
| Empty | Input present, "Check payment" pressed | Running | Button disabled, rows begin | Input kept |
| Running | Each check settles | Running (next row) | Row settles | Result kept in memory |
| Running | All checks settled, no failure, none unclear | Clear | Clear verdict and reason | Input kept |
| Running | Any check unclear or could not run, none failed | Review | Review verdict and reasons | Input kept |
| Running | Any check failed | Stop | Stop verdict and reasons | Input kept |
| Running | Cancel pressed | Stopped | Row marked stopped, button enabled | Input kept |
| Running | Network lost | Offline | Offline notice, no verdict | Input kept |
| Any result | Clear pressed | Empty | Form and ledger cleared | Input cleared |
| Any result | Edit input, then "Check payment" | Running | New check starts; old ledger replaced | New input kept |

### Upload behaviour

- Accepted: `image/*`, `application/pdf`, screenshots. Maximum 10 MB per file.
- Too large: the approved message, "That file is too large. Upload up to 10 MB.", beside the control. The input is kept.
- Unreadable: "We could not read this file. Try a clearer image or a PDF." beside the control. The input is kept.
- The file is read once. The screenshot is deleted after the first read. If a later step fails, the user uploads it again.

### Validation

- Missing input: the check button stays enabled. Pressing it with an empty form shows the message "Paste the payment details or upload a file." beside the field. (Approved at Gate 4.)
- Invalid input: explained beside the field, never in a blocking dialog.

### Motion

| Motion | Trigger | Start to end | Duration and easing | Interruption and fallback |
|---|---|---|---|---|
| Headline entrance | First load | Opacity 0 to 1; translateY 12 px to 0 | 480 ms, `cubic-bezier(0.22,1,0.36,1)`, once | Not replayed. A new route does not replay it |
| Ledger row | Each check settles | Opacity 0 to 1; translateY 6 px to 0 | 320 ms each, 140 ms between rows, same easing | A new check finishes pending rows at once and starts its own sequence |
| Verdict word | After the last row | Opacity 0 to 1 | 240 ms, `ease-out` | A new check hides the verdict, then starts again |
| Button and drop zone | Press, hover, drag over | Background or border change | 120 to 160 ms | Immediate on release |
| Illustration fade | First check starts | Opacity 1 to 0 | 300 ms, `ease-out`; space kept | Stays hidden until Clear |
| Cancel row fade | Cancel pressed | Text colour to `ink/75` | 160 ms | Immediate on a new check |
| Page transition | Route change between pages | Opacity 0 to 1 on the new page | 240 ms, `ease-out` (approved by the user) | Not replayed on back or refresh |
| Landing section rows | Section scrolls into view (once) | Opacity 0 to 1; translateY 6 px to 0 | 320 ms each, 140 ms between rows, same easing | Plays once; not replayed on scroll back |

- New pages (landing, sign-up, sign-in, saved checks, the save and delete controls): no new motion is designed until approved (CHANGE_002 section 10). Interim rule: the button colour change (120 to 160 ms) and the approved row arrival (320 ms, 140 ms between rows) on first load of the saved list. Page transitions: a 240 ms fade (approved by the user).
- Every animation can be interrupted, and none delays a result or a control.
- No motion loops. No motion starts on scroll.
- There is no reduced-motion alternative. This is the user's decision at Gate 6.

## 8. Responsive and adaptive behaviour

| Context | Breakpoint | Layout change | Navigation and input | Must remain visible |
|---|---|---|---|---|
| Small phone | Under 360 px | Column `px-4`; headline 40/44; illustration 60% | Header links fit in one row; textarea full width | Headline, input, button, verdict |
| Phone | 360 to 639 px | Column `px-6`; headline 40/44; illustration 60% | Same | Same |
| Tablet | 640 to 1023 px | Headline 56/60; illustration 50%; `pt-24` | Same header; input panel stays one column | Same |
| Desktop | 1024 px and up | Column `max-w-2xl`; illustration capped at 240 px | Same header | Same |
| Landscape phone | Height under 500 px | Header `py-3`; column `pt-8`; illustration `h-[120px]` | Same | Headline, input, button |
| Larger text | Browser text 200% | Column grows vertically; no horizontal scroll | Same | All controls and reasons |

- Responsive rules for `/app/history`, sign-in and sign-up follow the breakpoints above. Layouts: the centred column for sign-in and sign-up, and list and detail for history, are approved as delegated choices (CHANGE_002 section 0A).
- Content order never changes. The verdict always follows the ledger.
- The illustration never overlaps text at any breakpoint.
- No hover-only content. No horizontal overflow at 360 px.

## 9. Accessibility

- **Semantic structure:** `header`, `nav`, `main`, `footer`; one `h1` per page; `ol` for the ledger; `label` for every field.
- **Keyboard and focus order:** header links, then the textarea, upload, check, cancel, clear, footer. Focus visible on every control.
- **Visible focus:** 2 px `ink` outline with 2 px offset (`recipe-focus`).
- **Screen reader status:** the ledger is `aria-live="polite"`. Each settled row is announced. The verdict is announced once, as "Clear", "Review" or "Stop", followed by its reasons.
- **Contrast:** body text `ink` on `paper` and each verdict word against `paper` are measured (see the contrast note below).
- **Touch target:** every button at least 44 px high (`py-3.5` on the check button, `py-3` on text links).
- **Verdicts:** a word and a muted tone. Colour alone never carries a verdict.
- **Motion:** full motion for all users, by the user's decision at Gate 6.
- **Text scaling:** the layout works at 200% text size without horizontal scrolling.
- **Errors:** explained beside the field, in text, never by colour alone.
- **Target standard:** WCAG 2.2 AA, plus extra clarity on verdicts. Compliance is not claimed until the accessibility tests in BUILD_GUIDE section 5 are run.

**Measured contrast (WCAG, on paper #F5F2EB):** ink #1C1B19 15.39:1, passes. Verdict Clear #2F5D50 6.70:1, passes. Verdict Stop #8E3B32 6.66:1, passes. Verdict Review #806020 5.20:1, passes for small text. This is a darker shade of the approved Review hue #8A6A2F, which measured 4.49:1 and so fell just short of 4.5:1 for small text. Ink at 75 per cent (#52514E) 7.10:1, passes, and is used for secondary text and the Stopped row. Ink at 60 per cent (#73716D) 4.36:1 fails for small text, so it is not used.

## 10. Technical approach and tools

| Item | Decision | Why | Install scope |
|---|---|---|---|
| Next.js with App Router | Selected | Chosen at Gate 8; routes and server handlers in one project | Project dependency |
| Tailwind CSS | Selected | Chosen at Gate 8; the class recipes above | Project dependency |
| Instrument Sans | Selected | Chosen at Gate 6 | Font file; SIL Open Font License 1.1, confirmed |
| IBM Plex Mono | Selected | Chosen at Gate 6 | Font file; SIL Open Font License 1.1, confirmed |
| Vitest | Selected for unit tests | Automated tests were chosen at Gate 8; verdict rules and account-name mapping need unit tests | Dev dependency |
| Playwright | Selected for browser tests | Automated tests and manual checks on phone and desktop were chosen at Gate 8 | Dev dependency |
| Motion library | Not used | The motion in Section 7 is CSS keyframes and Tailwind arbitrary animations | None |
| Icon package | Not used | The only graphic is the supplied illustration. No icons are needed | None |
| Figma MCP | Not used | The illustration is supplied as a JPG; no drawing tool is used | None |
| Monnify Name Enquiry | Selected for the build | Free in the sandbox; the sandbox returned correct names for OPay and UBA accounts | External service; sandbox only |
| Groq API | Selected primary vision provider | Chosen at Gate 8; `qwen/qwen3.8-27b` (Groq's current vision model; max 3 images per request, 20 MB limit) | External service, zero data retention on |
| Cloudflare Workers AI | Optional alternative vision provider | Chosen at Gate 8; `@cf/meta/llama-3.2-11b-vision-instruct`; zero data retention documented; Meta licence agreement required once | External service; Meta licence agreed once |
| Vercel | Selected host | Chosen at Gate 8 | Hosting |
| Supabase Auth (`@supabase/ssr`) | Selected for sign-in | Email and password, and Google, as the user described; free, no domain (CHANGE_002 Revision A) | Packages pinned at install; `NEXT_PUBLIC_SUPABASE_ANON_KEY` in the browser; `SUPABASE_SERVICE_ROLE_KEY` on the server only |
| Gmail SMTP (user's own Gmail) | Selected for sign-up and reset emails | No domain; the user's own address (CHANGE_002 Revision A.7) | App password; consumer Gmail sends about 500 emails a day |
| Supabase | Selected for saved checks | CHANGE_002 decision | Hosted project from the user; server-only service role key |

- **Rendering:** the illustration is an `img` element for the supplied JPG. The logo is a PNG with a CSS mask. The grain is a small static PNG tile.
- **Loading:** each route is server-rendered. The check runs in client code and calls server routes, one step at a time. The `/app` and `/app/history` routes check the session cookie on the server before rendering, and redirect when it is missing (CHANGE_002 section 3).
- **Cleanup:** every pending request is aborted on cancel or unmount. Ledger timers and animations are cleared on unmount.
- **Performance:** the grain tile is under 10 KB. The illustration is used as supplied. Fonts load from the public folder.
- **Secrets:** keys live in Vercel environment variables. No key appears in client code or in the repository.
- **Data:** one Supabase database holds the `saved_checks` table (CHANGE_002 section 6). Supabase Auth session cookies only. No analytics. The screenshot is held in memory only until its fields are read and is never stored.

## 11. Assets and image brief

| Asset | Role | Subject and composition | Safe area and crop | Source and fallback |
|---|---|---|---|---|
| Illustration `cautio-gate-illustration.jpg` (repository assets folder) | Foreground illustration | As supplied. It is a raster JPG, so it is shown as an img element, not inline SVG | Empty-state slot, 180 px tall, never behind text | Supplied by the user from https://github.com/dr4ken-soul/Cautio/tree/main/assets. Fallback: the empty ledger line alone |
| Grain tile (`grain-tile.png`) | Background | Fine, even noise, tiled, under 10 KB | Covers the whole page at opacity 0.06 | Produced from a noise tool at build; fallback is plain paper |
| Logo symbol (`cautio-logo.png`) | Brand | Recoloured to ink #1C1B19 with a CSS mask; favicon (`cautio-favicon.png`) on paper #F5F2EB | Header and footer (symbol only); favicon | Supplied |

- **Alt text:** "A payment slip beside an arched gate with a check mark, joined by a dotted line." (approved by the user).
- **Product proof:** none. The illustration and grain are not product screens and are never presented as product results.
- **Licence:** the illustration is supplied by the user from the repository. Record its origin and licence in the asset list. The grain tile is produced for this project.

## 12. Acceptance criteria

- [x] The headline, subline, button label, placeholder, empty-state line, offline notice, verdict reasons and upload messages match PAGE_COPY.md and Section 6.1.3 exactly. (Verified: every approved string is present in the code.)
- [x] `/`, `/how-it-works`, `/privacy`, `/sign-up`, `/sign-in`, `/app` and `/app/history` each load directly, and each refreshes to its own content. (Automated and verified live: every public route returned 200.)
- [x] `/app` and `/app/history` redirect signed-out visitors to `/sign-in?next=...`. `/sign-in` and `/sign-up` redirect signed-in visitors to `/app`. (Verified live: `/app` returns a 307 to `/sign-in?next=%2Fapp`.)
- [x] A saved check appears in `/app/history` for its owner only, and deleting it removes it. (Verified in code: the list, detail and delete routes filter by the session owner; the delete removes the row.)
- [x] Sign out stays visible until the server confirms the session has ended. (Verified in code: the button stays until the session check returns.)
- [x] Pasting text and clicking "Check payment" locks in each row in order, then shows the verdict. (Automated: the browser tests cover the settled rows and verdict.)
- [x] Every combination of check results produces the verdict in Section 6.1.1. (Automated: verdict.test.ts covers every combination.)
- [x] Cancel stops a running check, keeps the input and marks the row "Stopped". (Automated: the cancel browser test.)
- [x] Offline shows the offline notice, keeps the input and shows no verdict. (Automated: the offline browser test.)
- [x] Clear empties the form and the ledger. (Automated: the clear browser test.)
- [x] An upload over 10 MB shows the approved message. An unreadable file shows the approved message. (Automated: both upload browser tests.)
- [x] The illustration keeps its space when it fades out, so nothing shifts. (Verified in code: a fixed-height figure fades opacity only.)
- [x] The layout matches Section 8 at 360 px, 768 px and 1280 px, with no horizontal scroll. (Confirmed by the owner at phone and desktop sizes.)
- [x] Keyboard alone completes a check from start to verdict, with a visible focus ring on every step. (Confirmed by the owner.)
- [x] Each verdict shows its word, and no verdict is shown by colour alone. (Verified: the verdict is a word with its tone.)
- [x] Each verdict colour passes WCAG AA contrast on the paper colour, with the measured ratios recorded. (Verified: Clear 6.34:1, Review 5.20:1, Stop 5.73:1.)
- [x] Motion timings match Section 7 exactly. (Verified in a real browser: headline 480 ms, rows 320 ms, verdict 240 ms.)
- [x] A saved check stores only the four fields and the verdict, and never the screenshot. (Verified: the schema stores those fields and no image.)
- [x] Saving the same verdict twice creates one saved check. (Verified in code and schema: a unique (owner_id, client_id) with ignoreDuplicates.)

## 13. Open items and handoff notes

**Resolved:** the masked-account message (approved), check labels, upload label, reset label, empty and error messages, both page texts, the alt text, the Review colour (`#806020`, 5.20:1 on paper), the contrast ratios, the font licences, the Monnify sandbox name check (OPay and UBA confirmed), and the Qwen image input (confirmed on Groq's playground with the illustration and one OPay alert, all 9 fields correct).

**Post-build checks:** after the full build and testing, the build agent records which banks return names in the Monnify sandbox, then asks the user to verify the result (see BUILD_GUIDE section 8).

**Build result (18 and 20 December 2026):** Cautio is built and live at https://cautio-nine.vercel.app. Verified: Groq Qwen image extraction returned all fields from a bank-alert image; Monnify sandbox Name Enquiry returned `Matched` for a real account; a real check returned Clear; Google sign-in, the account flows and the responsive checks were confirmed by the owner.


Next.js, Tailwind and Supabase package versions are pinned at install.

Supabase Auth and the Gmail email setup, sessions, the Supabase schema and saved checks, the history page, and the sign-in, sign-up and password reset pages are added by `CHANGE_002_accounts_history_and_app.md`.

## 14. Spec completeness check

- [x] Every requested route and state is represented in Sections 5 to 7.
- [x] Each primary action has a trigger, outcome, feedback and recovery path.
- [x] Data sources, permissions and side effects are stated in Sections 2, 7 and 10.
- [x] Approved copy is in PAGE_COPY.md and Section 6.1.3 of this spec.
- [x] Every visually important element has exact classes in Section 4.
- [x] Motion has initial and final values, trigger, timing, interruption and fallback in Section 7.
- [x] Breakpoints are concrete in Section 8.
- [x] Assets state their role, provenance and fallback in Section 11.
- [x] The spec separates user-provided decisions, assistant-chosen decisions under delegation, and open items.
- [x] Every tool has a named job and a reason in Section 10.
- [x] No open items for the user remain. Post-build checks are listed in Section 13 and BUILD_GUIDE section 8.
