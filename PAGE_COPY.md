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

**In short:** Cautio reads four details to run your check. It does not store them, and it does not keep your screenshots.

**What we read.** We read only the recipient name, account number, bank and amount from what you paste or upload. We do not read anything else in a screenshot, and we do not use it for any other purpose.

**Screenshots.** We read a screenshot once to find those four details, then delete it from memory straight away. If a later step fails, you upload the screenshot again. We never write a screenshot to disk or to a database.

**What we keep.** We do not keep your screenshot, and the AI providers do not keep it after processing. Cautio stores no account, no payment history and no record of a check once it is finished. It uses no cookies and no analytics.

**Who processes your details.** Two kinds of third-party service handle your details, and each receives only what its check needs.

- **An AI service** reads screenshots to find the four details. It is set not to keep the content after processing.
- **A verification service** checks the recipient name against the account number and bank, and handles these details under its own terms.

Both may process data outside Nigeria.

**How long we keep it.** Nothing is kept after your check. Your details stay only on your screen until you clear them or leave the page.

**Your rights.** Under the Nigeria Data Protection Act, 2023, you can ask what personal data we hold about you, ask us to correct it, or ask us to delete it. Cautio keeps nothing after a check, so there is usually nothing to correct or delete. If you believe we hold something, write to us, and you can also complain to the Nigeria Data Protection Commission.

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
