# Cautio

Check a bank transfer before you send it. Cautio reads the payment details you paste or the
screenshot you upload, runs three checks and returns Clear, Review or Stop with reasons.

Live at https://cautio-nine.vercel.app (project `psycho-projects/cautio`, GitHub
`dr4ken-soul/Cautio`, production branch `main`).

## Stack

- Next.js (App Router) and Tailwind CSS
- Groq Qwen vision for screenshots, with Cloudflare Workers AI as an optional alternative
- Monnify sandbox Name Enquiry for the account name check in this build
- Didit bank account check for live use
- Vercel for hosting

The account name check runs against Monnify's sandbox in this build. The hackathon rules do not
require live data. Set `ACCOUNT_CHECK_PROVIDER=didit` and add a funded `DIDIT_API_KEY` for a live
check.

## Live status verified 18 December 2026

- Groq Qwen extracted all fields from a bank-alert image through `POST /api/extract` (name,
  account number, bank, amount, currency, date, status, transaction number).
- Monnify sandbox Name Enquiry returned `Matched` for a real account through
  `POST /api/check/account` (`0068687503` at bank code `232`).
- Didit is configured and reachable; the account-check call returns `402` ("not enough
  credits") until the account is topped up at https://business.didit.me. That top-up is a user
  step, not a code change.
- Post-build checks in `FRONTEND_SPEC.md` Section 13 are the remaining user verifications.

## Routes

- `/` the check screen
- `/how-it-works` what each check does
- `/privacy` what is read, kept and deleted
- `POST /api/extract`, `POST /api/check/account`, `POST /api/check/urgency`

## Environment

All provider keys live in the Vercel production environment for `psycho-projects/cautio` and in
the local `.env` (git-ignored). Required variables:

| Variable | Purpose | Status |
|---|---|---|
| `GROQ_API_KEY` | Screenshot and PDF field extraction (primary vision) | Set in Vercel |
| `GROQ_VISION_MODEL` | Defaults to `qwen/qwen3.8-27b` | Set in Vercel |
| `MONNIFY_API_KEY` | Monnify sandbox Name Enquiry login | Set in Vercel |
| `MONNIFY_SECRET_KEY` | Monnify sandbox Name Enquiry login | Set in Vercel |
| `MONNIFY_BASE_URL` | Defaults to `https://sandbox.monnify.com` | Set in Vercel |
| `DIDIT_API_KEY` | Live account check; needs a top-up to answer | Set in Vercel |
| `DIDIT_BASE_URL` | Defaults to `https://verification.didit.me` | Set in Vercel |
| `ACCOUNT_CHECK_PROVIDER` | `monnify` for the build, `didit` for live | Set in Vercel |
| `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN` | Optional fallback vision | Unset (optional) |

## Local setup

```bash
# install dependencies
npm install

# copy the environment template
cp .env.example .env

# run the app
npm run dev
```

Fill `.env` with your own provider keys. No key belongs in the repository.

## Tests

```bash
# unit tests
npm test

# browser tests
npm run test:e2e

# type check
npm run lint
```

## Data handling

Cautio stores nothing after a check: no database, no cookies and no analytics. A screenshot is
read once in memory and is never written to disk.

## Credits

Next.js, React and Tailwind CSS; Groq and the Qwen vision model; Cloudflare Workers AI;
Monnify; Didit; Vercel. Instrument Sans and IBM Plex Mono are used under the SIL Open Font
License 1.1; the licence texts are in `public/fonts/`.

