# UI sources

Every UI still in `assets/ui/` is a real capture of the running Cautio app
(`E2E_MODE=1`, signed-in view skipped via the `x-e2e: 1` header), taken with Playwright
Chromium at 1440x900, device scale 2, on 20 December 2026.

| File | Route / state | Source |
|---|---|---|
| s1-landing.png | `/` | live local build |
| s2-app-empty.png | `/app` empty | live local build |
| s3-app-typed.png | `/app` with the alert typed | live local build |
| s4-app-result-match.png | verdict `Clear`, rows Matched | live local build, API response from https://cautio-nine.vercel.app |
| s5-app-result-stop.png | verdict `Stop`, name mismatch | live local build, API response from https://cautio-nine.vercel.app |
| s6-app-result-review.png | verdict `Review`, pressure words | live local build, API response from https://cautio-nine.vercel.app |
| s8-history.png | `/app/history` signed out in e2e mode | live local build |
| s8b-account.png | `/app/account` signed out in e2e mode | live local build |
| s9-signin.png | `/sign-in` | live local build |
| s9b-signup.png | `/sign-up` | live local build |
| s9c-how.png | `/how-it-works` | live local build |
| s9d-privacy.png | `/privacy` | live local build |

The local server has no Monnify credentials (they are write-only secrets in Vercel), so
the browser routed `/api/check/account` to the live deployment. The bank response is
real, only the network path is rewritten. No UI is mocked or redrawn.
