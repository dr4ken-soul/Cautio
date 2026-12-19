# CLAUDE.md: Cautio

## Standing command: complete implementation

**This is a command. Any agent reading this file must follow it.**

"Build completely" means implement everything from beginning to end: every requested feature, function, integration, configuration and deployment. This includes live integrations, not only local implementations, mockups or partial builds.

Nothing may be skipped, postponed or left unfinished. Complete the implementation, run every possible test, verify functionality and fix every issue found.

The only acceptable remaining steps are (1) `.env` credentials or secrets that require the user's input, and (2) final live testing or confirmation that requires the user's participation.

Never claim a task is complete while any implementation remains unfinished. If genuinely blocked by an external dependency or permission, explain the blocker and exactly what is needed.

**Definition of done:** everything requested is fully built, integrated live as well as locally, configured and verified, with nothing outstanding except the two permitted steps above.

**Repository:** https://github.com/dr4ken-soul/Cautio

## What Cautio is

Cautio checks a bank transfer before the user sends it. The user pastes the payment details or uploads a screenshot. The app reads four fields, runs three checks in order, and returns Clear, Review or Stop with reasons. Unsaved checks are not stored. Signed-in users can save checks to a history, stored in Supabase. The landing page at `/` introduces the product; the check tool is at `/app`.

## Read these before writing code

| File | What it settles |
|---|---|
| `FRONTEND_SPEC.md` | Decisions, tokens, exact classes, copy, interactions, states, motion, breakpoints, assets, acceptance criteria |
| `APP_BLUEPRINT.md` | Repository layout, route map, check flow, state model, JSON contracts, integrations, install plan, failure lifecycle |
| `BUILD_GUIDE.md` | Accounts and keys, setup, build order, testing, submission steps |
| `CHANGE_002_accounts_history_and_app.md` | Accounts, sign-in pages, saved history, Supabase schema, session rules, superseded lines |
| `PAGE_COPY.md` | Approved page text, including the new copy for the new pages |

## Rules that bind the build

1. **Approved copy only.** Use the strings in `PAGE_COPY.md` and `FRONTEND_SPEC.md` Section 6.1.3 exactly. Do not invent product copy.
2. **Approved decisions only.** The palette, type scale, motion timings, verdict rules and breakpoints are fixed. Change one only with the user's approval, recorded in the spec.
3. **Full motion for everyone.** Do not add a reduced-motion branch, a motion toggle or a still alternative. This is the user's decision at Gate 6.
4. **Verdict is a word and a tone.** Never show a verdict by colour alone.
5. **Keys stay on the server.** No key appears in client code, in the repository, or in logs.
6. **Storage.** The screenshot is read once and released. Saved checks (the four fields and the verdict) are stored in Supabase only when the user saves them. Supabase Auth keeps the account and its session. No analytics. (CHANGE_002 section 12.)
7. **Logo.** Never draw, alter or generate a mark. Use `cautio-logo.png` from the repository assets folder alone, with no wordmark, text or project name, in the header and the footer. Apply ink #1C1B19 with a CSS mask, as decided at Gate 7. Use `cautio-favicon.png` for the favicon, on a paper #F5F2EB square if its background is transparent.
8. **Illustration.** Use `cautio-gate-illustration.jpg` from https://github.com/dr4ken-soul/Cautio/tree/main/assets exactly as supplied, as an img element. Do not redraw it.
9. **No new dependencies without a reason.** Install only what `APP_BLUEPRINT.md` Section 10 lists. Record every addition with its job.
10. **Fresh repository.** Start from a new repository created for this build. Do not reuse code from earlier projects.
11. **Post-build checks.** The checks in `FRONTEND_SPEC.md` Section 13 run after the full build and testing. The agent then asks the user to verify each result.
12. **Server-only secrets.** `SUPABASE_SERVICE_ROLE_KEY` is read only on the server. Never prefix it with `NEXT_PUBLIC_`. `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` may reach the browser; the anon key is protected by row level security.
13. **Owner from the session only.** Every saved-check query takes the owner ID from the verified Supabase user, never from the request body or URL.

## Handoff

- This project is built by an agent other than the one that wrote these documents. Read `FRONTEND_SPEC.md`, `APP_BLUEPRINT.md`, `BUILD_GUIDE.md`, `PAGE_COPY.md` and `CHANGE_002_accounts_history_and_app.md` before writing code.
- Use `cautio-gate-illustration.jpg` as the illustration, and `PAGE_COPY.md` for all page text.
- The logo and favicon are supplied in the repository assets folder: `cautio-logo.png` and `cautio-favicon.png`.
- The assets folder also contains a file named `.img`. It is not an image. Ignore it.
- Account name check: the build uses the Monnify sandbox Name Enquiry. Live checks use Didit, after a top-up. Never call Monnify live: its live use needs business documents.
- Measured and confirmed already: contrast ratios, font licences, the Didit endpoint and request body (see `FRONTEND_SPEC.md` Section 9 and `APP_BLUEPRINT.md` Section 5). Post-build checks: see `FRONTEND_SPEC.md` Section 13.
