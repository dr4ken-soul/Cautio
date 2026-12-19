import Link from 'next/link';
import RevealSection from '@/components/RevealSection';

export default function LandingPage() {
  return (
    <main className="relative z-10">
      <section className="relative overflow-hidden border-b border-ink/15">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[url('/hero-cautio.jpg')] bg-cover bg-center opacity-40"
        />
        <div className="absolute inset-0 bg-paper/70" />
        <div className="relative mx-auto flex w-full max-w-2xl flex-col items-center px-6 pb-20 pt-16 text-center sm:pt-24">
          <h1 className="animate-[headline-in_480ms_cubic-bezier(0.22,1,0.36,1)_both] text-[40px] font-semibold leading-[44px] tracking-tight sm:text-[56px] sm:leading-[60px]">
            Check before you send
          </h1>
          <p className="mt-5 max-w-md text-base leading-6 text-ink/75">
            Paste a payment or upload a bank alert. Cautio checks the details and shows you why.
          </p>
          <Link
            href="/app"
            className="mt-8 bg-ink px-6 py-3.5 text-base font-medium text-paper transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Check a payment
          </Link>
        </div>
      </section>

      <RevealSection>
        <h2 className="text-2xl font-semibold">How it works</h2>
        <ol className="mt-6 divide-y divide-ink/15 border-y border-ink/15 text-left">
          <li className="flex items-baseline justify-between gap-4 py-4">
            <span className="font-mono text-[13px] uppercase tracking-[0.12em]">Account name</span>
            <span className="max-w-sm text-right text-sm">checks the recipient name against the account number and bank.</span>
          </li>
          <li className="flex items-baseline justify-between gap-4 py-4">
            <span className="font-mono text-[13px] uppercase tracking-[0.12em]">Bank and amount</span>
            <span className="max-w-sm text-right text-sm">checks the four details are all there and agree.</span>
          </li>
          <li className="flex items-baseline justify-between gap-4 py-4">
            <span className="font-mono text-[13px] uppercase tracking-[0.12em]">Urgency language</span>
            <span className="max-w-sm text-right text-sm">looks for pressure wording.</span>
          </li>
        </ol>
      </RevealSection>

      <RevealSection>
        <p className="mx-auto max-w-lg text-xl leading-8">
          Unsaved checks are not stored. Screenshots are never kept. A check is saved only when you choose to save it.
        </p>
      </RevealSection>

      <RevealSection>
        <h2 className="text-2xl font-semibold">What the verdicts mean</h2>
        <ul className="mx-auto mt-6 max-w-lg space-y-3 text-left">
          <li><span className="font-semibold text-clear">Clear:</span> none of the checks finds a risk.</li>
          <li><span className="font-semibold text-review">Review:</span> one check is unclear, or a check could not run.</li>
          <li><span className="font-semibold text-stop">Stop:</span> one check fails. Do not send until you have confirmed the details.</li>
        </ul>
      </RevealSection>

      <RevealSection>
        <h2 className="text-2xl font-semibold">Save your checks and find them later.</h2>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <Link href="/sign-up" className="bg-ink px-6 py-3.5 text-base font-medium text-paper">
            Create account
          </Link>
          <Link href="/sign-in" className="px-6 py-3.5 text-base underline underline-offset-4">
            Sign in
          </Link>
        </div>
      </RevealSection>
    </main>
  );
}
