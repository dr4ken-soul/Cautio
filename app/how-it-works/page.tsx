import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'How it works',
};

export default function HowItWorks() {
  return (
    <main className="relative z-10 mx-auto w-full max-w-2xl px-6 pb-24 pt-16 sm:pt-24">
      <h1 className="text-[40px] font-semibold leading-[44px] tracking-tight sm:text-[56px] sm:leading-[60px]">
        How Cautio checks a payment
      </h1>
      <div className="mt-8 space-y-5 text-base leading-7">
        <p>
          Before you send money, Cautio runs three checks and gives you one verdict with its
          reasons. Here is what each check looks at, what each result means, and where Cautio
          stops.
        </p>

        <h2 className="pt-4 text-2xl font-semibold">The three checks</h2>
        <p>
          <strong>Account name.</strong> Cautio asks an independent verification service whether
          the recipient name matches the bank account number and bank you entered. The service
          returns one of four results: matched, unclear, failed, or could not run. A name that is
          close but not exact is unclear rather than failed, so a small typo does not
          automatically stop a payment.
        </p>
        <p>
          <strong>Bank and amount.</strong> Cautio checks that the recipient name, account
          number, bank and amount are all present and readable. If one is missing, or two details
          do not agree, the check is unclear.
        </p>
        <p>
          <strong>Urgency language.</strong> Cautio looks for pressure wording, such as &quot;send
          now&quot;, &quot;urgent&quot; or &quot;last chance&quot;. Finding it makes the check
          unclear. Cautio reads the words only. It does not judge the person you are paying.
        </p>

        <h2 className="pt-4 text-2xl font-semibold">What the verdicts mean</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Clear:</strong> none of the checks finds a risk.
          </li>
          <li>
            <strong>Review:</strong> one check is unclear, or a check could not run. Read the
            reasons and look again before you send.
          </li>
          <li>
            <strong>Stop:</strong> one check fails. Do not send until you have confirmed the
            account details with the recipient or your bank.
          </li>
        </ul>
        <p>Stop outranks Review, and Review outranks Clear. Any single check can change the verdict.</p>

        <h2 className="pt-4 text-2xl font-semibold">What Cautio cannot do</h2>
        <p>
          Cautio cannot see your bank&apos;s records, the recipient&apos;s intentions, or whether
          the money will arrive. It does not send, hold or move money. A Clear verdict reflects the
          details you gave us. It is not a guarantee.
        </p>
      </div>
    </main>
  );
}
