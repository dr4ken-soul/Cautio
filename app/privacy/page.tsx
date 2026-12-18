import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy',
};

export default function Privacy() {
  return (
    <main className="relative z-10 mx-auto w-full max-w-2xl px-6 pb-24 pt-16 sm:pt-24">
      <h1 className="text-[40px] font-semibold leading-[44px] tracking-tight sm:text-[56px] sm:leading-[60px]">
        How Cautio handles your details
      </h1>
      <div className="mt-8 space-y-5 text-base leading-7">
        <p>
          <strong>In short:</strong> Cautio reads four details to run your check. It does not
          store them, and it does not keep your screenshots.
        </p>
        <p>
          <strong>What we read.</strong> We read only the recipient name, account number, bank
          and amount from what you paste or upload. We do not read anything else in a screenshot,
          and we do not use it for any other purpose.
        </p>
        <p>
          <strong>Screenshots.</strong> We read a screenshot once to find those four details, then
          delete it from memory straight away. If a later step fails, you upload the screenshot
          again. We never write a screenshot to disk or to a database.
        </p>
        <p>
          <strong>What we keep.</strong> We do not keep your screenshot, and the AI providers do
          not keep it after processing. Cautio stores no account, no payment history and no record
          of a check once it is finished. It uses no cookies and no analytics.
        </p>
        <p>
          <strong>Who processes your details.</strong> Two kinds of third-party service handle
          your details, and each receives only what its check needs.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>An AI service</strong> reads screenshots to find the four details. It is set
            not to keep the content after processing.
          </li>
          <li>
            <strong>A verification service</strong> checks the recipient name against the account
            number and bank, and handles these details under its own terms.
          </li>
        </ul>
        <p>Both may process data outside Nigeria.</p>
        <p>
          <strong>How long we keep it.</strong> Nothing is kept after your check. Your details
          stay only on your screen until you clear them or leave the page.
        </p>
        <p>
          <strong>Your rights.</strong> Under the Nigeria Data Protection Act, 2023, you can ask
          what personal data we hold about you, ask us to correct it, or ask us to delete it.
          Cautio keeps nothing after a check, so there is usually nothing to correct or delete. If
          you believe we hold something, write to us, and you can also complain to the Nigeria
          Data Protection Commission.
        </p>
        <p>
          <strong>Questions about your data:</strong>{' '}
          <a
            href="mailto:web3psycho000@gmail.com"
            className="underline underline-offset-4"
          >
            web3psycho000@gmail.com
          </a>
        </p>
        <p className="text-sm italic text-ink/75">Last updated: December 2026</p>
      </div>
    </main>
  );
}
