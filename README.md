# Cautio

Check a bank transfer before you send it. Cautio reads the payment details you paste or the
screenshot you upload, runs three checks and returns Clear, Review or Stop with reasons.

## Stack

- Next.js (App Router) and Tailwind CSS
- Groq Qwen vision for screenshots, with Cloudflare Workers AI as an optional alternative
- Monnify sandbox Name Enquiry for the account name check in this build
- Didit bank account check for live use
- Vercel for hosting

The account name check runs against Monnify's sandbox in this build. The hackathon rules do not
require live data. Set `ACCOUNT_CHECK_PROVIDER=didit` and add `DIDIT_API_KEY` for a live check.

## Routes

- `/` the check screen
- `/how-it-works` what each check does
- `/privacy` what is read, kept and deleted
- `POST /api/extract`, `POST /api/check/account`, `POST /api/check/urgency`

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
