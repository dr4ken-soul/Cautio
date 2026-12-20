# Narration script

Locked voice: the audition voice approved by the owner on 20 December 2026 (Edge TTS).
Hard names are spoken as: Cautio (KAW-tee-oh), Monnify (MON-ih-fy), Supabase (SOO-pah-base), Vercel (ver-SELL).

One line per scene. Timings are targets in the 150s timeline, at 120 BPM (bar = 2s).

| Scene | In | Out | Line |
|---|---|---|---|
| S0 Hook | 0:00.5 | 0:03.5 | The money leaves before you check the name. |
| S1 Setup | 0:06.5 | 0:17.5 | Here is a bank alert. A name, a ten digit account, an amount. If the name is wrong, the money still goes. Cautio checks the name with the bank before you send. |
| S2 Paste | 0:20.5 | 0:24.0 | This is the live app. Paste the bank alert. |
| S3 Read | 0:32.5 | 0:38.0 | The alert is read, and the fields land in the form. Account, bank, amount, and the name. |
| S4 Match | 0:44.5 | 0:53.5 | Now the bank lookup. Monnify returns the name on that account: Oluwatobiloba Agbede. It matches what I typed, so the verdict is Clear. |
| S5 Stop | 0:58.5 | 1:05.5 | Same account, different name. No match. The verdict is Stop, with the reason on the card. |
| S6 Pressure | 1:10.5 | 1:15.5 | Pressure language counts too. Urgent, send now, last chance. Review. |
| S7 API | 1:20.5 | 1:24.0 | The same check from the terminal, against the live deployment. |
| S8 History | 1:32.5 | 1:36.5 | Every check you keep goes to history. Open it, or delete it. |
| S9 Architecture | 1:42.5 | 2:04.5 | Under the hood: Next.js on Vercel, Supabase for sign in and history with row level security, Monnify for the bank lookup, and a vision model to read the alert. What it does not do: it never moves money, it does not keep your screenshot, and the name check runs on the Monnify sandbox today. The verdict is rules, not a score: name match, details, pressure words. Every reason is on screen. |
| S10 Endcard | 2:10.5 | 2:18.5 | Cautio. Check the name before the money leaves. cautio-nine dot vercel dot app. You decide. |

British English throughout: "ten digit", "row level security", "Oluwatobiloba Agbede" in full.
