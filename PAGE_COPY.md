# Cautio: Approved page copy

Approved at Gate 3 on the user's instruction. Use this text exactly.

## /how-it-works

**Title:** How Cautio checks a payment

Before you send money, Cautio runs three checks and gives you one verdict with its reasons. Here is what each check looks at, what each result means, and where Cautio stops.

### The three checks

**Account name.** Cautio asks an independent verification service whether the recipient name matches the bank account number and bank you entered. The service returns one of four results: matched, unclear, failed, or could not run. A name that is close but not exact is unclear rather than failed, so a small typo does not automatically stop a payment.

**Bank and amount.** Cautio checks that the recipient name, account number, bank and amount are all present and readable. If one is missing, or two details do not agree, the check is unclear.

**Urgency language.** Cautio looks for pressure wording, such as "send now", "urgent" or "last chance". Finding it makes the check unclear. Cautio reads the words only. It does not judge the person you are paying.

### What the verdicts mean

- **Clear:** none of the checks finds a risk.
- **Review:** one check is unclear, or a check could not run. Read the reasons and look again before you send.
- **Stop:** one check fails. Do not send until you have confirmed the account details with the recipient or your bank.

Stop outranks Review, and Review outranks Clear. Any single check can change the verdict.

### What Cautio cannot do

Cautio cannot see your bank's records, the recipient's intentions, or whether the money will arrive. It does not send, hold or move money. A Clear verdict reflects the details you gave us. It is not a guarantee.

## /privacy

**Title:** How Cautio handles your details

**In short:** Cautio reads four details to run your check. Unsaved checks are not stored. A check is saved only when you choose to save it, and screenshots are never kept.

**What we read.** We read only the recipient name, account number, bank and amount from what you paste or upload. We do not read anything else in a screenshot, and we do not use it for any other purpose.

**Screenshots.** We read a screenshot once to find those four details, then delete it from memory straight away. If a later step fails, you upload the screenshot again. We never write a screenshot to disk or to a database.

**What we keep.** When you sign up, we keep your email address and a password stored in a secure form, so you can sign in. We keep the checks you choose to save, so you can see your history. We keep the four details and the verdict, never the screenshot. You can delete any saved check. Cautio uses cookies to keep you signed in, and no analytics.

**Who processes your details.** Two kinds of third-party service handle your details, and each receives only what its check needs.

- **An AI service** reads screenshots to find the four details. It is set not to keep the content after processing.
- **A verification service** checks the recipient name against the account number and bank, and handles these details under its own terms.

Both may process data outside Nigeria.

Service providers that run our database, sign-in and email handle your account and the checks you choose to save, and only for those purposes.

**How long we keep it.** Saved checks stay until you delete them. Checks you do not save are not kept after you clear them or leave the page.

**Your rights.** Under the Nigeria Data Protection Act, 2023, you can ask what personal data we hold about you, ask us to correct it, or ask us to delete it. Unsaved checks are kept nowhere, and you can delete any saved check at any time. If you believe we hold something, write to us, and you can also complain to the Nigeria Data Protection Commission.

**Questions about your data:** web3psycho000@gmail.com

*Last updated: December 2026*

## Other approved copy

- Error boundary: "Something went wrong. Your details are kept, so try again."
- Check labels: "Account name", "Bank and amount", "Urgency language"
- Upload label: "Choose a screenshot or PDF"
- Reset label: "Clear"
- Masked account number: "This screenshot hides part of the account number. Paste the full 10-digit number to check the account name."
- Bank not readable from a screenshot: "We could not read the bank. Choose the bank for this account." (the bank is chosen from BANK_LIST.md)
- Empty input: "Paste the payment details or upload a file."

## New copy for the new pages (approved by the user)

Corrections to the approved privacy text, all approved by the user:
- "In short" line on /privacy (replaces the earlier line, which said Cautio does not store the four details).
- "Your rights" sentence on /privacy (replaces "Cautio keeps nothing after a check").
- "What we keep" on /privacy: applied and approved (email and password, not Privy).


These strings were approved by the user as written.

Sign-up page (`/sign-up`):
- Heading: "Create your account"
- Subline: "Save your checks and find them later. Sign up with an email address and password, or with Google."
- Buttons: "Create account" and "Continue with Google"
- Link: "Already have an account? Sign in"
- After sign-up: "Check your email to confirm your account."

Sign-in page (`/sign-in`):
- Heading: "Sign in"
- Subline: "Sign in with your email and password, or with Google."
- Buttons: "Sign in" and "Continue with Google"
- Links: "Forgot password?" and "New user? Create an account"
- Sign-in did not match: "That email and password do not match. Try again."

Forgot password and reset (`/forgot-password`, `/reset-password`):
- Heading: "Forgot your password?"
- Button: "Send reset link"
- After sending: "If an account exists for this email, a reset link is on its way."
- New password heading and button: "Set a new password" and "Save new password"
- Invalid or expired link: "This reset link has expired. Request a new one."

Header and app:
- While the session is checked: "Checking account..."
- Once confirmed: "Account connected"
- Sign-out button: "Sign out"
- Save button: "Save check"; after saving: "Saved"
- Toast after saving: "Saved to your history"
- Save failure: "We could not save this check. Try again."
- Signed out, when trying to save: "Sign in to save checks"

Saved checks (`/app/history`):
- Empty state: "No saved checks yet. Save a check from the check page to see it here."
- Delete dialog: "Delete this check? It will be removed from your history." with "Delete" and "Cancel"
- Delete failure: "We could not delete this check. Try again."

Privacy page additions (approved, now in the approved text above):
- These two categories are added to the generic wording the user approved. Approval needed.

## Landing page copy (approved by the user)

Hero: headline "Check before you send" (approved). Subline: "Paste a payment or upload a bank alert. Cautio checks the details and shows you why." (approved). Button: "Check a payment".

How it works: heading "How it works".
- Account name: checks the recipient name against the account number and bank.
- Bank and amount: checks the four details are all there and agree.
- Urgency language: looks for pressure wording.

Privacy promise: "Unsaved checks are not stored. Screenshots are never kept. A check is saved only when you choose to save it."

Verdict meanings: heading "What the verdicts mean".
- Clear: none of the checks finds a risk.
- Review: one check is unclear, or a check could not run.
- Stop: one check fails. Do not send until you have confirmed the details.

Sign-in call to action: "Save your checks and find them later." Buttons: "Create account" (to /sign-up) and "Sign in" (to /sign-in).

Footer: Product: "How it works", "Check a payment". Trust: "Privacy". Account: "Sign in", "Sign up". Data line: "Unsaved checks are not stored."
