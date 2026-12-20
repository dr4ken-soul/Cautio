# Cautio Demo Video: Storyboard

The locked plan is in `../docs/DEMO_VIDEO.md`. This file is the scene-by-scene production spec.
Format `hackathon-demo`, 150s, 1920x1080, 30fps, 120 BPM (beat 15f, bar 60f), voice-over plus caption plates.

Creative direction:
- Concept: "before the money leaves". The product is shown at the exact moment of doubt, then proven live.
- Identity: Cautio's own palette from `app/globals.css`: paper `#F5F2EB`, ink `#1C1B19`, clear `#2F5D50`, review `#806020`, stop `#8E3B32`.
- Type: Instrument Sans (display and UI), IBM Plex Mono (terminal, chips, meta).
- Motion language: `expo.out` reveals, `in-out-quart` camera pushes, 2 to 6 frame stagger, 1.2 percent beat pulse on live elements. No bounce outside the logo.
- Ground: light for the product, dark for terminal and architecture, light endcard. Every ground change is on a bar and marks an argument change.

| # | Scene | Time | Bars | Purpose |
|---|---|---|---|---|
| S0 | Hook | 0:00 to 0:06 | 1 to 3 | The risk, with the product already present |
| S1 | Setup | 0:06 to 0:20 | 4 to 9 | The pre-send screen and the stakes |
| S2 | Paste | 0:20 to 0:32 | 10 to 15 | The live app takes the alert |
| S3 | Read | 0:32 to 0:44 | 16 to 21 | Fields extracted, each landing |
| S4 | Match | 0:44 to 0:58 | 22 to 28 | Bank lookup returns the real name, Clear |
| S5 | Stop | 0:58 to 1:10 | 29 to 34 | Wrong name, Stop, reason on card |
| S6 | Pressure | 1:10 to 1:20 | 35 to 39 | Pressure words, Review |
| S7 | API | 1:20 to 1:32 | 40 to 45 | Real terminal proof, dark ground |
| S8 | History | 1:32 to 1:42 | 46 to 50 | Saved row, detail, delete |
| S9 | Architecture and scope | 1:42 to 2:10 | 51 to 64 | 3-node system plus honest limits, dark |
| S10 | Endcard | 2:10 to 2:30 | 65 to 74 | Claim, URL, restraint line, logo last |

## Scene specs

### S0 Hook (0:00 to 0:06)
1. Purpose: feel the risk in 3 seconds, see the product immediately.
2. Composition: pre-send screenshot in a device panel left 40 percent, headline right. Red hairline box on the recipient name.
3. Animation: box draws in 6 frames at 0:01, headline words stagger 3 frames each, panel pushes 4 percent.
4. Typography: hero 96px, one accent word ("name") in stop red.
5. Camera: slow push into the name, 6 percent over the scene.
6. Voice-over: "The money leaves before you check the name."
7. Audio: low thud on the box, soft riser into the cut.
8. Timing: VO 2.8s, starts 0:00.5.
9. Transition: hard polarity cut into S1 at bar 3.

### S1 Setup (0:06 to 0:20)
1. Purpose: understand the object being checked.
2. Composition: the pre-send card large, centered, then the account line highlighted, then the Cautio hero headline and CTA.
3. Animation: card settles with `expo.out`, hairline moves to the account line, hero headline reveals word by word, cursor hovers the CTA.
4. Typography: eyebrow mono 20px tracked, hero 88px, meta 24px.
5. Camera: 1.15 scale push into the account line, then back to 1.0.
6. Voice-over: "Here is a bank alert. A name, a ten digit account, an amount. If the name is wrong, the money still goes. Cautio checks the name with the bank before you send."
7. Audio: paper slide, tick on the hover.
8. Timing: VO 10.5s, starts 0:06.5.
9. Transition: state morph, the CTA collapses to a chip, the chip expands into the app header.

### S2 Paste (0:20 to 0:32)
1. Purpose: this is the live app.
2. Composition: real `/app` capture in a browser frame, input left, ledger right.
3. Animation: typed alert text, cursor moves to Check, press 1.0 to 0.92 to 1.0.
4. Typography: app UI at native size, reframed to 1080p with 7 percent margin.
5. Camera: hold, then 1.1 push on the input.
6. Voice-over: "This is the live app. Paste the bank alert."
7. Audio: real keystrokes, dry click on press.
8. Timing: VO 3.0s at 0:20.5.
9. Transition: continuous hold into S3.

### S3 Read (0:32 to 0:44)
1. Purpose: the app reads the alert.
2. Composition: form fields filling one by one, highlight per landing field.
3. Animation: stagger 4 frames per field, brief glow per field.
4. Typography: field labels mono 22px, values 30px.
5. Camera: hold on the form.
6. Voice-over: "The alert is read, and the fields land in the form. Account, bank, amount, and the name."
7. Audio: one tick per field, staggered, pitched apart.
8. Timing: VO 5.2s at 0:32.5.
9. Transition: hold into S4.

### S4 Match (0:44 to 0:58)
1. Purpose: prove the bank lookup, the aha moment.
2. Composition: three metric rows resolving, verdict card filling Clear, registered name beside the typed name.
3. Animation: pending pulse 12 frames, rows resolve 6 frames apart, verdict stamps with a 2-frame overshoot.
4. Typography: verdict 120px display, rows 28px mono.
5. Camera: 1.08 push on the verdict.
6. Voice-over: "Now the bank lookup. Monnify returns the name on that account: OLUWATOBILOBA AGBEDE. It matches what I typed, so the verdict is Clear."
7. Audio: pending pulse, low thunk plus soft chime.
8. Timing: VO 8.6s at 0:44.5.
9. Transition: hold into S5.

### S5 Stop (0:58 to 1:10)
1. Purpose: the failure case is handled.
2. Composition: name edited, failed row, verdict Stop with reason line.
3. Animation: field select, retype, press, row fails, verdict flips with a hard 4-frame cut and red accent only on the failed row and verdict.
4. Typography: same family as S4 so the flip reads.
5. Camera: locked.
6. Voice-over: "Same account, different name. No match. The verdict is Stop, with the reason on the card."
7. Audio: typing, click, heavier impact on Stop.
8. Timing: VO 6.4s at 0:58.5.
9. Transition: hold into S6.

### S6 Pressure (1:10 to 1:20)
1. Purpose: social-engineering signal.
2. Composition: alert with pressure words, urgency row Unclear, verdict Review, matched words highlighted.
3. Animation: highlights wipe over each pressure word, row resolves Unclear, Review card.
4. Typography: highlight 30px with 40 percent review tint.
5. Camera: 1.05 push.
6. Voice-over: "Pressure language counts too. Urgent, send now, last chance. Review."
7. Audio: typing, click, mid pop.
8. Timing: VO 4.6s at 1:10.5.
9. Transition: gradient light-band wipe into dark S7.

### S7 API (1:20 to 1:32) dark
1. Purpose: technical judges see real output.
2. Composition: terminal panel, mono 34px minimum, command and JSON.
3. Animation: type the command, JSON appears line by line, one wrong-name run after.
4. Typography: IBM Plex Mono 34px, line height 1.62.
5. Camera: hold, slight 1.03 push.
6. Voice-over: "The same check from the terminal, against the live deployment."
7. Audio: keyboard burst, terminal tick, data blip.
8. Timing: VO 3.2s at 1:20.5.
9. Transition: light-band wipe back to light S8.

### S8 History (1:32 to 1:42)
1. Purpose: it keeps what you choose.
2. Composition: `/app/history` with one real row, detail panel, delete.
3. Animation: row pop, panel slide, delete confirm, row exits.
4. Typography: app UI native.
5. Camera: hold.
6. Voice-over: "Every check you keep goes to history. Open it, or delete it."
7. Audio: pop, air swish, soft confirm tick.
8. Timing: VO 3.8s at 1:32.5.
9. Transition: cut to dark S9.

### S9 Architecture and scope (1:42 to 2:10) dark
1. Purpose: how it is built, and what it honestly does not do.
2. Composition: 3 nodes drawn with hairline connectors, then the scope table, term left, plain sentence right.
3. Animation: node 1, line, node 2, line, node 3, then scope rows one per beat. Accent only on the live path.
4. Typography: node labels mono 30px, scope rows 30px with 22px gloss.
5. Camera: slow drift 2 percent.
6. Voice-over: the architecture and honesty line from the plan.
7. Audio: line ticks, one low sweep on the scope reveal.
8. Timing: VO 22s at 1:42.5.
9. Transition: hard cut to light at bar 65.

### S10 Endcard (2:10 to 2:30)
1. Purpose: leave with the claim and the address.
2. Composition: headline, URL, repo, restraint line, logo building last.
3. Animation: headline words in 4 frames each, URL mask reveal, logo strokes then lock with a warm thunk.
4. Typography: headline 84px, URL 44px mono, restraint 26px.
5. Camera: static, deliberate.
6. Voice-over: "Cautio. Check the name before the money leaves. cautio-nine dot vercel dot app. You decide."
7. Audio: final swell, warm thunk on the lock, clean tail to silence.
8. Timing: VO 7.5s at 2:10.5.
9. Transition: none, held endcard to the last frame.
