# Cautio Demo Video: Full Pre-Build Plan

Format: `hackathon-demo` (Proof of Working Build), per FORMATS.md.
Mode pairing: `evidence-demo` (structural owner) + `product-ui-film` (interface and data).
Status: planned, not built. Voice approved by the owner on 20 December 2026.

## 0. Locked Decisions

| Item | Value |
|---|---|
| Runtime | 150s (2:30), inside the 60 to 180s spec |
| Frame | 16:9, 1920x1080, 30fps, H.264 mp4 |
| Tempo | 120 BPM, 4/4. Beat = 0.5s = 15 frames. Bar = 2s = 60 frames. 75 bars total |
| Music | Minimal kinetic bed, cuts on bar lines only |
| Voice | Edge TTS, calm narration, approved by the owner |
| Captions | Bottom-center plate in a reserved safe band, never over UI |
| Mix | About -15 LUFS integrated, true peak <= -1.0 dBTP |
| Ground logic | Light = the product you see. Dark = what runs underneath (terminal, architecture) |

## 1. Runtime Map (all cuts on bar lines)

| Act | Time | Bars | Job |
|---|---|---|---|
| Act 0 Hook | 0:00 to 0:06 | 1 to 3 | The failure, with the product already visible |
| Act 1 Setup | 0:06 to 0:26 | 4 to 13 | Stakes with one real artifact |
| Act 2 Live proof | 0:26 to 1:46 | 14 to 53 | The real flow, seven steps |
| Act 3 Architecture and scope | 1:46 to 2:12 | 54 to 66 | System diagram plus honest limits |
| Act 4 Verdict and lockup | 2:12 to 2:30 | 67 to 75 | Claim, URL, logo last |

Timeline grid command to run before authoring:

    node scripts/timing-grid.mjs --seconds 150 --fps 30 --bpm 120 --beats-per-bar 4 --cuts 6,26,36,48,62,76,86,96,106,132

## 2. Full Timecoded Script

Format per beat:
VO = spoken line. CAP = caption plate text. VIS = what is on screen. ACT = interaction. SEAM = transition. SFX = sound. CHIP = step indicator.

### Act 0, Hook (0:00 to 0:06, bars 1 to 3), ground: light

- VO: "The money leaves before you check the name."
- CAP: "SENT BEFORE YOU CHECK"
- VIS: The locked pre-send screenshot (`docs/demo/pre-send-opay-100.jpg`), cropped tight on the recipient name and the amount, red hairline box on the name. Then a hard cut into the live Cautio `/app` screen with the alert text already pasted and the verdict card mid resolve.
- ACT: None. No cursor. No intro card, no logo.
- SEAM: Hard polarity cut at bar 3 into Act 1.
- SFX: Low thud on the name box, riser tail into the cut.
- CHIP: none yet.

### Locked asset: the pre-send screenshot

Owner-approved on 20 December 2026. File: `docs/demo/pre-send-opay-100.jpg` (720x1474, portrait).

It shows the OPay transfer screen before sending: Transfer to OPay Account, recipient OLUWATOBILOBA AGBEDE, phone/account 810 567 3062, Amount NGN 100, Confirm. It is a pre-send screen, not a receipt, which is exactly Cautio's moment.

Use in the film:
- Act 0 hook: crop tight on the recipient name and amount, a red hairline box on the name.
- Act 1: the full card, then a push into the account number line.
- Portrait crop: it is 720x1474, so frame it inside a device-style panel with the 16:9 ground around it. Never stretch it.
- Keep the phone number visible, the owner approved it. No other personal data is added.

### Act 1, Setup and stakes (0:06 to 0:26, bars 4 to 13), ground: light

- VO: "Here is a bank alert. A name, a ten digit account, an amount. If the name is wrong, the money still goes. Cautio checks the name with the bank before you send."
- CAP sequence (one plate, text swaps on beats): "A REAL BANK ALERT" -> "WRONG NAME, MONEY GONE" -> "CHECK BEFORE YOU SEND"
- VIS: The pre-send screenshot returns in its device panel, then a push into the account number line. Then the Cautio landing hero at `/` with the headline and the CTA button, held 1 bar.
- ACT: Cursor moves to the CTA and hovers, no click yet.
- SEAM: In place state morph: the CTA button collapses into a chip, the chip expands into the `/app` header.
- SFX: Soft air slide on the alert, UI tick on the hover.
- CHIP: appears at bar 12: `01 PASTE`.

### Act 2, Live proof (0:26 to 1:46, bars 14 to 53), ground: light except the terminal beat

#### Step 1, Paste (0:26 to 0:36, bars 14 to 19)
- VO: "This is the live app. Paste the bank alert."
- CAP: "PASTE THE ALERT"
- VIS: Real `/app` screen at 1440 wide capture, reframed to 1080p with a 7 percent margin. The alert text appears in the input with real typing.
- ACT: Cursor clicks the input, pastes, then moves to the Check button and presses with a 1.0 -> 0.92 -> 1.0 scale.
- SEAM: none, continuous camera hold.
- SFX: Real keystroke takes, 3 to 6 variations. Dry click on press.
- CHIP: `01 PASTE`.

#### Step 2, Read (0:36 to 0:48, bars 20 to 25)
- VO: "The alert is read, and the fields land in the form. Account, bank, amount, and the name."
- CAP: "FIELDS EXTRACTED"
- VIS: Zoom into the form. Each field fills in sequence, with a 2 to 6 frame stagger: account number first, then bank, then amount, then recipient name. Each field gets a brief highlight on landing.
- ACT: No cursor. The camera holds the form.
- SEAM: none.
- SFX: One soft tick per field, staggered and pitched slightly differently.
- CHIP: `02 READ`.

#### Step 3, Bank check (0:48 to 1:02, bars 26 to 32)
- VO: "Now the bank lookup. Monnify returns the name on that account: OLUWATOBILOBA AGBEDE. It matches what I typed, so the verdict is Clear."
- CAP: "BANK SAYS THE NAME" -> "MATCH: CLEAR"
- VIS: The check button pressed, a short pending state, then three metric rows resolve: ACCOUNT NAME Matched, BANK AND AMOUNT Matched, URGENCY LANGUAGE Matched. The verdict card fills with Clear. The registered name appears next to the typed name.
- ACT: Cursor presses Check.
- SEAM: none.
- SFX: Pending pulse, then a low thunk plus a soft chime on the verdict.
- CHIP: `03 BANK CHECK` then `04 VERDICT`.

#### Step 4, Stop (1:02 to 1:16, bars 33 to 39)
- VO: "Same account, different name. No match. The verdict is Stop, with the reason on the card."
- CAP: "WRONG NAME" -> "STOP"
- VIS: The name field is edited to a different name, Check pressed, ACCOUNT NAME resolves Failed, verdict card flips to Stop with its reason line. Ground stays light, but a single red accent appears only on the failed row and the verdict.
- ACT: Cursor selects the name field, retypes, presses Check.
- SEAM: none.
- SFX: Typing, click, a heavier low impact on Stop.
- CHIP: `04 VERDICT`.

#### Step 5, Pressure (1:16 to 1:26, bars 40 to 44)
- VO: "Pressure language counts too. Urgent, send now, last chance. Review."
- CAP: "PRESSURE LANGUAGE" -> "REVIEW"
- VIS: An alert with pressure words is pasted. URGENCY LANGUAGE resolves Unclear, the verdict card shows Review with the matched words highlighted in the input.
- ACT: Paste, Check.
- SFX: Typing, click, a mid pop.
- CHIP: `05 PRESSURE`.

#### Step 6, Live API (1:26 to 1:36, bars 45 to 49), ground: dark
- VO: "The same check from the terminal, against the live deployment."
- CAP: "LIVE API, REAL OUTPUT"
- VIS: Dark terminal panel, mono type at 34px minimum. Command types out, real JSON response appears:

      curl -s -X POST https://cautio-nine.vercel.app/api/check/account \
        -H 'Content-Type: application/json' \
        -d '{"recipientName":"OLUWATOBILOBA AGBEDE","accountNumber":"8105673062","bankCode":"999992"}'

      {"result":"match","row":"Matched"}

  Then one more run with a wrong name returning `{"result":"no_match","row":"Failed"}`.
- ACT: None. Real captured output, no mock.
- SEAM: Gradient light-band wipe into dark, and back to light after.
- SFX: Keyboard burst, terminal tick, soft data blip on each JSON.
- CHIP: `06 API`.

#### Step 7, History (1:36 to 1:46, bars 50 to 53)
- VO: "Every check you keep goes to history. Open it, or delete it."
- CAP: "YOUR HISTORY, YOUR CALL"
- VIS: Real `/app/history` with one saved row showing a real date, bank, amount and verdict. Click the row, the detail panel opens with the full fields, then Delete is pressed and the row leaves.
- ACT: Cursor click row, click Delete, confirm.
- SEAM: none.
- SFX: Pop on row land, air swish on panel open, soft confirm tick on delete.
- CHIP: `07 HISTORY`.

### Act 3, Architecture and honest scope (1:46 to 2:12, bars 54 to 66), ground: dark

- VO: "Under the hood: Next.js on Vercel, Supabase for sign in and history with row level security, Monnify for the bank lookup, and a vision model to read the alert. What it does not do: it never moves money, it does not keep your screenshot, and the name check runs on the Monnify sandbox today. The verdict is rules, not a score: name match, details, pressure words. Every reason is on screen."
- CAP: "UNDER THE HOOD" -> "HONEST SCOPE"
- VIS: Three node diagram, drawn, not shown as a slide. Node 1 `NEXT.JS / VERCEL` (the app). Node 2 `SUPABASE` (auth, saved_checks, RLS). Node 3 `MONNIFY SANDBOX` plus `VISION MODEL` (the alert reader). Lines draw between them in sequence. Then the scope lines appear one per beat as a table, technical term on the left, plain sentence on the right:
  - `Name check | Monnify sandbox today, live keys drop in`
  - `Verdicts | Rules you can read, not a black box`
  - `Money | It never moves funds`
  - `Screenshot | Read, then discarded, never stored`
  - `Inbox | No SMS or email access`
- ACT: None.
- SEAM: Dark stays until bar 66, then hard cut to light endcard.
- SFX: Line draw ticks, one low sweep on the scope reveal.
- CHIP: `08 SCOPE`.

### Act 4, Verdict and lockup (2:12 to 2:30, bars 67 to 75), ground: light

- VO: "Cautio. Check the name before the money leaves. cautio-nine dot vercel dot app. You decide."
- CAP: none. The endcard carries the text.
- VIS: Statement headline "Check the name before the money leaves." Then the URL `cautio-nine.vercel.app` and the GitHub handle. Logo builds last, stroke by stroke. A restraint line sits under it: "It does not move money, and it does not keep your screenshot."
- ACT: None.
- SFX: Swell into a final warm thunk on the logo lock.
- CHIP: fades out at bar 67.

## 3. Voice Script (single block for TTS)

    The money leaves before you check the name.

    Here is a bank alert. A name, a ten digit account, an amount. If the name is wrong, the money still goes. Cautio checks the name with the bank before you send.

    This is the live app. Paste the bank alert.

    The alert is read, and the fields land in the form. Account, bank, amount, and the name.

    Now the bank lookup. Monnify returns the name on that account: OLUWATOBILOBA AGBEDE. It matches what I typed, so the verdict is Clear.

    Same account, different name. No match. The verdict is Stop, with the reason on the card.

    Pressure language counts too. Urgent, send now, last chance. Review.

    The same check from the terminal, against the live deployment.

    Every check you keep goes to history. Open it, or delete it.

    Under the hood: Next.js on Vercel, Supabase for sign in and history with row level security, Monnify for the bank lookup, and a vision model to read the alert. What it does not do: it never moves money, it does not keep your screenshot, and the name check runs on the Monnify sandbox today. The verdict is rules, not a score: name match, details, pressure words. Every reason is on screen.

    Cautio. Check the name before the money leaves. cautio-nine dot vercel dot app. You decide.

Pronunciation pass (same as the approved audition): Cautio = KAW-tee-oh, Monnify = MON-ih-fy, Supabase = SOO-pah-base, Vercel = ver-SELL. After generation, run an offline transcript pass and compare word by word. Any drifting word is re-generated, never shipped.

## 4. Caption System

- Position: bottom center, inside a reserved band of 120px at 1080p, below all UI content and above the lower margin.
- The band is reserved from frame one, so no UI element ever sits under a caption.
- Container: dark chip, 8px corner radius, 24px padding, max 2 lines.
- Type: app sans, sentence case, 32 to 36px minimum, one phrase per plate, 3 to 5 words.
- Duration: at least 0.8s after settling, and it persists for the whole shot it narrates.
- Color: white on near-black chip, never the accent color.

## 5. Visual System

- Margins: 7 percent of frame width, unbroken.
- Hierarchy: exactly three tiers. Eyebrow (mono, tracked, low contrast), hero (display, high contrast), meta (mono, hairline rules).
- Palette: the Cautio app tokens, pulled from the app's own CSS at build time. No new colors. One accent per frame maximum. Verdict color appears only on the verdict card and its matching row.
- Type: the app's own stack for UI frames. Mono for the terminal, the step chip and the architecture diagram.
- Step chip: top right, mono, uppercase, `01 PASTE` style, persistent across Act 2 and Act 3, never animates across shots, only its text changes.
- Ground: light for the product, dark for terminal and architecture, light endcard. Every ground switch is a bar-aligned cut or a gradient wipe, and each one marks a change in the argument.
- Motion grammar: `expo.out` reveals, `in-out-quart` camera moves, no bounce springs outside the logo sting. Stagger 2 to 6 frames everywhere. Beat micro-pulse of 1.2 percent scale on live elements.
- No dead holds: every readable hold carries a slow push, live cursor, or ambient pulse.

## 6. Architecture Beat Content

    [ JUDGE VIEW, 3 NODES ]
    NEXT.JS ON VERCEL  ->  SUPABASE (auth, saved_checks, RLS)
    NEXT.JS ON VERCEL  ->  MONNIFY SANDBOX (name enquiry)
    NEXT.JS ON VERCEL  ->  VISION MODEL (reads the alert)

Drawn as a system diagram with mono labels, hairline connectors, and one accent on the live path. No logos larger than a chip.

## 7. Honest Scope Beat Content

- Name check: Monnify sandbox today. Live keys drop in without code changes.
- Verdicts: rules you can read (name match, detail completeness, pressure words), not a black box score.
- Money: it never moves funds.
- Screenshot: read, then discarded, never stored.
- Inbox: no SMS or email access. You paste, it checks.

## 8. Endcard

- Headline: "Check the name before the money leaves."
- URL: cautio-nine.vercel.app
- Repo: github.com/dr4ken-soul/Cautio
- Restraint line: "It does not move money, and it does not keep your screenshot."
- Logo builds last and settles on the beat.

## 9. Music and Sound Design

- Bed: 120 BPM minimal kinetic pulse, warm sub on beats 1 and 3, soft hats on eighths, one analog pad. Riser bars 52 to 54 into the architecture, drop at bar 67 on the endcard.
- All cuts on bar lines. Major structural hits capped at one per 2 seconds.
- Foley: real layered WAVs per event (typing, clicks, pops, thunks, chime, whooshes, terminal ticks), 3 to 6 round-robin takes, shared room reverb, one designed sound per major visual event.
- Hero SFX are three part layers: transient, body, tail. Sub bass only on the 3 to 5 biggest moments.
- Music ducks 3 to 6 dB under the voice. Voice is always loudest.
- Deliver: VO stem, music stem, SFX stem, and the mix.

## 10. Live Capture Checklist

Routes to capture for real, no mockups:
- `/` landing (hero, CTA).
- `/app` check tool, signed in.
- `/app/history` with one saved row, detail open, then delete.
- `/sign-in` only if needed for the auth beat (not planned, keep runtime tight).

Seed data, real and verified:
- Account `8105673062`, bank `999992` (OPAY 3), registered name `OLUWATOBILOBA AGBEDE`, expected `Matched` / Clear.
- Same account with a different typed name, expected `Failed` / Stop.
- An alert with pressure words, expected Unclear / Review.
- One saved history row with a real timestamp.

Assertions before recording any frame:
- Each route renders real content, not a skeleton (assert the mounted component, never networkidle alone).
- The API returns the JSON shown in the terminal beat, captured from the real deployment on the day.
- The history row shows a real date, not "Invalid Date".

Privacy scrub:
- The only personal screenshot in frame is the owner-approved pre-send card (`docs/demo/pre-send-opay-100.jpg`). It shows the owner's own name and phone number, approved deliberately.
- The name Monnify returns is the owner's, and it is shown unmasked by decision.
- No tokens, keys, emails, session ids, balances or third-party details in frame.

## 11. Production Pipeline and QA Gates

- Brief: 5 part `BRIEF.md` (GOAL, DELIVERY, LAYOUT, TIMELINE, REVIEW).
- Assets: `ui/UI-SOURCES.md` with every capture and its source, `SFX_PLAN.md` for sounds, `CREDITS.md` for any licensed media.
- Engine: deterministic HTML and GSAP composition on a virtual clock, capturing the real Cautio UI at 2x, then ffmpeg assembly. Engine availability is verified at build time before authoring.
- Stills gate, before any full render, 4 frames for your approval:
  1. Hook frame with the pre-send screenshot and the name box.
  2. Core match frame with the Matched rows and Clear.
  3. Stop frame with the failed row and the reason.
  4. Endcard lockup.
  Plus a longest headline overflow test in the real font.
- Timing gate: the timeline grid command above, every cut ON BAR.
- Audio gate: `ffmpeg -nostdin -i final.mp4 -af ebur128=peak=true -f null -` targeting about -15 LUFS and <= -1.0 dBTP.
- Video gate: ffprobe stream parity, contact sheets for stacked ghosts, text collisions, and dead holds.
- Deliverables: master mp4, cover still, caption sidecar, VO stem, music stem, SFX stem.

## 12. Open Points for the Owner

1. The name shown in the verdict: DECIDED, show it. The bank-registered name OLUWATOBILOBA AGBEDE appears unmasked, because real data is the demo's trust device and a masked name weakens the proof. It is the owner's own name in the owner's own demo. No tokens, keys, emails, session ids or real receipts ever appear in frame.
2. Music: settled. No track supplied, so I compose the tempo locked bed myself.
3. The plan is committed to the repo as `docs/DEMO_VIDEO.md`.
