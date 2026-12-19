import Link from 'next/link';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="relative z-10 mx-auto w-full max-w-5xl border-t border-ink/15 px-6 py-6 text-sm text-ink/75">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <Link
          href="/"
          aria-label="Cautio home"
          className="h-6 w-6 text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          <Logo className="h-6 w-6" />
        </Link>
        <div className="grid grid-cols-3 gap-8">
          <div>
            <p className="font-mono text-[13px] uppercase tracking-[0.12em] text-ink">Product</p>
            <ul className="mt-2 space-y-1">
              <li><Link href="/how-it-works" className="underline-offset-4 hover:underline">How it works</Link></li>
              <li><Link href="/app" className="underline-offset-4 hover:underline">Check a payment</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-[13px] uppercase tracking-[0.12em] text-ink">Trust</p>
            <ul className="mt-2 space-y-1">
              <li><Link href="/privacy" className="underline-offset-4 hover:underline">Privacy</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-[13px] uppercase tracking-[0.12em] text-ink">Account</p>
            <ul className="mt-2 space-y-1">
              <li><Link href="/sign-in" className="underline-offset-4 hover:underline">Sign in</Link></li>
              <li><Link href="/sign-up" className="underline-offset-4 hover:underline">Sign up</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <p className="mt-6 border-t border-ink/15 pt-4 text-sm">Unsaved checks are not stored.</p>
    </footer>
  );
}
