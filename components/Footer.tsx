import Link from 'next/link';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="relative z-10 mx-auto w-full max-w-5xl border-t border-ink/15 px-6 py-6 text-sm text-ink/75">
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="Cautio home"
          className="h-6 w-6 text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          <Logo className="h-6 w-6" />
        </Link>
        <nav className="flex gap-5" aria-label="Footer">
          <Link
            href="/how-it-works"
            className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            How it works
          </Link>
          <Link
            href="/privacy"
            className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Privacy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
