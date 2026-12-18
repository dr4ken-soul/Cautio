# Cautio: Frontend Specification

## 1. Metadata

- **Project:** Cautio, a fintech check for bank transfers. Built for Zura Hack: Beta Edition (online, 7 to 20 December 2026, WAT)
- **Track:** Fintech and payments
- **Target output:** Responsive web app (phones, tablets, desktops, equal priority)
- **Status:** Ready for review. Gates 0 to 9 are closed. Section 13 lists post-build checks only
- **Repository:** https://github.com/dr4ken-soul/Cautio
- **Requested scope:** One check screen, two static pages (`/how-it-works`, `/privacy`), and the full interaction behaviour of a check
- **Out of scope:** Accounts, history, saved payees, notifications, multi-language support, reduced-motion alternative (user decision at Gate 6), any integration with a bank's own systems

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
| Screens: one check screen, verdict shown in place, no history screen | User-provided | Gate 3 | Confirmed |
| Routes: `/`, `/how-it-works`, `/privacy` | User-provided | Gate 3 | Page copy approved (see PAGE_COPY.md) |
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
- **Constraints:** No account, no storage of user payments, English only, equal design weight for phone and desktop.

### Project Identity Fingerprint

- **Information rhythm:** One statement, one input, then a ledger that builds line by line. Reading moves down the column.
- **Spatial composition:** A single centred column. The ledger is the only element that grows with the result.
- **Typography character:** Instrument Sans for the statement and prose. IBM Plex Mono for account numbers, amounts and each ledger line, so evidence reads as data.
- **Image and material direction:** One monoline illustration in the approved ink on light paper. A very subtle static grain. No photography, no gradients.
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

- Preserved on back, refresh or return: nothing. The hackathon build stores no data, so a refresh clears the form and the ledger.
- Optional steps: pasting versus uploading. Irreversible steps: none. The check itself changes nothing and sends nothing on the user's behalf.
- Shown before any action: the page never starts a check without the user pressing "Check payment".

### Routes and access

| Route | Entry | Direct link | Back or close | State preserved |
|---|---|---|---|---|
| `/` | Public | Renders the empty check screen | Browser back leaves the page | None |
| `/how-it-works` | Public, from header link | Renders the page | Browser back returns to `/`, empty | None |
| `/privacy` | Public, from header link | Renders the page | Browser back returns to `/`, empty | None |

No login, no role, no redirect rules. Refreshing `/` shows the empty state.

## 3. Creative direction

- **Chosen concept:** A check that shows its work. The verdict is built from visible checks, not delivered as a badge.
- **Why it fits:** The user is about to send money. Seeing each check lock in, with its reason, builds trust in the verdict and avoids a bare "Stop" that the user cannot explain.
- **Recipes adapted (from `COMPOSITION_RECIPES.md`):** Recipe 2, the editorial statement, for the headline. Recipe 17, the task workbench, for the input panel and its single action. Recipe 4, before, process and outcome, adapted from a horizontal three-stage layout into a vertical ledger so it works on a phone without sideways scrolling. Each check is a line that settles, and the verdict word closes the ledger.
- **What to avoid:** a hero with a card grid, gradient blobs, floating decorative objects, a dashboard of charts, and any real-looking bank screen.
- **Distinctiveness check:** In monochrome, with the illustration removed, the page still reads as statement, input, then ledger. That is not a standard hero.

## 4. Platform and design system

- **Platform:** Responsive web app, Next.js with the App Router, Tailwind CSS.
- **Navigation model:** Quiet top rule with the symbol left, "How it works" and "Privacy" right. No hamburger menu, no sticky bar, no button in the header.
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
| Nav links | `a` "How it works", "Privacy" | `recipe-link` | Hover: underline; focus: outline | None |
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
| Verdict | `p` | `mt-10 animate-[verdict-in_240ms_ease-out_both] text-5xl font-semibold tracking-tight` plus one of `text-clear`, `text-review`, `text-stop` | Clear, Review, Stop | 48 px |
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
- **Icons:** none are needed. The illustration is the only graphic. If an icon is later required, it must be hand-authored inline SVG, not an icon package.
- **Never** draw, recolour, alter or generate a mark.

## 5. Information architecture and screens

```text
Cautio
├── /               Check screen: statement, input, ledger, verdict
├── /how-it-works   What each check does, and what it cannot see
├── /privacy        What is read, kept and deleted
└── Footer          Symbol, links
```

| Screen | User purpose | Primary action | Key content | Composition |
|---|---|---|---|---|
| `/` | Check a payment before sending | "Check payment" | Headline, subline, input, ledger, verdict, illustration | Recipes 2, 17 and 4, adapted (Section 3) |
| `/how-it-works` | Understand each check and its limits | None (reading page) | Three checks, verdict rule, limits | Centred column with prose |
| `/privacy` | Understand what happens to the data | None (reading page) | Read, keep, delete, providers | Centred column with prose |

## 6. Page and screen specifications

### 6.1 Check screen (`/`)

- **Purpose:** run a check and show its verdict.
- **Entry conditions:** a direct link or a header link. No condition.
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
| Account name | Name check of the recipient name against the account number and bank: Monnify sandbox in the build, Didit account check live | Matched, Unclear, Failed, Could not run |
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

### 6.4 Footer

- **Content:** the symbol, and links to /how-it-works and /privacy. No name text.
- **Classes:** see Section 4 element classes.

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

### State inventory

| Component | Initial | First load | Refresh | Empty | Success | Error or offline | Interrupted or stale | Disabled |
|---|---|---|---|---|---|---|---|---|
| Check screen | Empty ledger, illustration visible | Headline entrance plays | Starts again, input cleared | Empty ledger line shown | Verdict and reasons shown | Upload message, or offline notice | A newer check replaces the older result | Check button while running |
| Ledger | Empty | None | Empty | "Your checks will appear here" | Rows settled, verdict shown | Row shows "Could not run" | Pending animations finish at once when a new check starts | None |
| Verdict | Hidden | None | Hidden | Hidden | Clear, Review or Stop | Review when a check could not run | Replaced when a newer check settles | None |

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
| Vitest | Selected for unit tests | Automated tests were chosen at Gate 8; verdict rules and Didit mapping need unit tests | Dev dependency |
| Playwright | Selected for browser tests | Automated tests and manual checks on phone and desktop were chosen at Gate 8 | Dev dependency |
| Motion library | Not used | The motion in Section 7 is CSS keyframes and Tailwind arbitrary animations | None |
| Icon package | Not used | The only graphic is the supplied illustration. No icons are needed | None |
| Figma MCP, Blender MCP | Not used | The illustration is supplied as a JPG; no drawing tool is used | None |
| Monnify Name Enquiry | Selected for the build | Free in the sandbox; the sandbox returned correct names for OPay and UBA accounts | External service; sandbox only |
| Didit, Identity verification product (bank account check) | Selected for live | Chosen at Gate 1; covers Nigeria | External service; live key after a top-up |
| Groq API | Selected primary vision provider | Chosen at Gate 8; `qwen/qwen3.8-27b` (Groq's current vision model; max 3 images per request, 20 MB limit) | External service, zero data retention on |
| Cloudflare Workers AI | Optional alternative vision provider | Chosen at Gate 8; `@cf/meta/llama-3.2-11b-vision-instruct`; zero data retention documented; Meta licence agreement required once | External service; Meta licence agreed once |
| Vercel | Selected host | Chosen at Gate 8 | Hosting |

- **Rendering:** the illustration is an `img` element for the supplied JPG. The logo is a PNG with a CSS mask. The grain is a small static PNG tile.
- **Loading:** each route is server-rendered. The check runs in client code and calls server routes, one step at a time.
- **Cleanup:** every pending request is aborted on cancel or unmount. Ledger timers and animations are cleared on unmount.
- **Performance:** the grain tile is under 10 KB. The illustration is used as supplied. Fonts load from the public folder.
- **Secrets:** keys live in Vercel environment variables. No key appears in client code or in the repository.
- **Data:** no database, no cookies, no analytics. The screenshot is held in memory only until its fields are read.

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

- [ ] The headline, subline, button label, placeholder, empty-state line, offline notice, verdict reasons and upload messages match PAGE_COPY.md and Section 6.1.3 exactly.
- [ ] `/`, `/how-it-works` and `/privacy` each load directly, and each refreshes to its own content.
- [ ] Pasting text and clicking "Check payment" locks in each row in order, then shows the verdict.
- [ ] Every combination of check results produces the verdict in Section 6.1.1.
- [ ] Cancel stops a running check, keeps the input and marks the row "Stopped".
- [ ] Offline shows the offline notice, keeps the input and shows no verdict.
- [ ] Clear empties the form and the ledger.
- [ ] An upload over 10 MB shows the approved message. An unreadable file shows the approved message.
- [ ] The illustration keeps its space when it fades out, so nothing shifts.
- [ ] The layout matches Section 8 at 360 px, 768 px and 1280 px, with no horizontal scroll.
- [ ] Keyboard alone completes a check from start to verdict, with a visible focus ring on every step.
- [ ] Each verdict shows its word, and no verdict is shown by colour alone.
- [ ] Each verdict colour passes WCAG AA contrast on the paper colour, with the measured ratios recorded.
- [ ] Motion timings match Section 7 exactly.

## 13. Open items and handoff notes

**Resolved:** the masked-account message (approved), check labels, upload label, reset label, empty and error messages, both page texts, the alt text, the Review colour (`#806020`, 5.20:1 on paper), the contrast ratios, the font licences, the Monnify sandbox name check (OPay and UBA confirmed), the Didit endpoint, and the Qwen image input (confirmed on Groq's playground with the illustration and one OPay alert, all 9 fields correct).

**Post-build checks:** after the full build and testing, the build agent confirms the Didit bank account check location, the Didit live price and top-up amount, which banks return names in the Monnify sandbox, and the Groq data-retention setting, then asks the user to verify each result (see BUILD_GUIDE section 8).

**Build result (18 December 2026):** Cautio is built and live at https://cautio-nine.vercel.app. Verified in this session: Groq Qwen image extraction returned all fields from a bank-alert image; Monnify sandbox Name Enquiry returned `Matched` for account `0068687503` at bank code `232`; the Didit key is configured and the endpoint is reachable, but the account answered `402` ("not enough credits") until a top-up at https://business.didit.me, so the live Didit result remains a user step. The Didit bank code must be the 6-digit NIP code (Access Bank is `000014`), not Monnify's 3-digit code.

**Assumptions to confirm during build:** the Monnify v2 endpoint and the Didit account check endpoint and request body match their documentation; the Groq model name is live on its platform; Next.js and Tailwind versions are pinned at install.

**Implementation order:** static layout, ledger and verdict with fixed sample data, extraction route, account name route (Monnify in the build), urgency check, verdict logic with tests, error and offline paths, the two static pages, then live testing.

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
