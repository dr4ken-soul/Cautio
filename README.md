# Cautio

Check a bank transfer before you send it. Cautio reads the payment details you paste or the
screenshot you upload, runs three checks and returns Clear, Review or Stop with reasons.

Live at https://cautio-nine.vercel.app (project `psycho-projects/cautio`, GitHub
`dr4ken-soul/Cautio`, production branch `main`).

## Stack

- Next.js (App Router) and Tailwind CSS
- Vision model for screenshots, with Cloudflare Workers AI as an optional alternative
- Monnify sandbox Name Enquiry for the account name check in this build
- Didit bank account check for live use
- Vercel for hosting

The account name check runs against Monnify's sandbox in this build. The hackathon rules do not
require live data. Set `ACCOUNT_CHECK_PROVIDER=didit` and add a funded `DIDIT_API_KEY` for a live
check.

## Live status verified 18 December 2026

- Vision extraction returned all fields from a bank-alert image through `POST /api/extract`.
- Monnify sandbox Name Enquiry returned `Matched` for a real account through
  `POST /api/check/account`.
- Didit is configured and reachable; its account check answered `402` (no credits) on the
  supplied key, so a top-up at https://business.didit.me is the remaining user step.

## Routes

- `/` the check screen
- `/how-it-works` what each check does
- `/privacy` what is read, kept and deleted
- `POST /api/extract`, `POST /api/check/account`, `POST /api/check/urgency`

## Environment

Provider keys are set in the Vercel production environment for `psycho-projects/cautio` and in
the local `.env`, which is git-ignored. The variable names are listed in `.env.example`.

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

A check reads four details and releases the screenshot without writing it to disk. Unsaved checks are not stored. Signed-in users can save a check to their history, which is kept in Supabase until they delete it or delete their account. Cautio uses Supabase Auth session cookies and no analytics. The privacy page explains what is read, kept and deleted.

## Credits

Next.js, React and Tailwind CSS; Monnify; Didit; Vercel. Instrument Sans and IBM Plex Mono are
used under the SIL Open Font License 1.1; the licence texts are in `public/fonts/`.

