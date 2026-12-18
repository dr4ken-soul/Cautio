import Link from 'next/link';
import Logo from './Logo';

export default function Header() {
  return (
    <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between border-b border-ink/15 px-6 py-5 pt-[calc(1.25rem+env(safe-area-inset-top))] [@media(max-height:500px)]:py-3">
      <Link
        href="/"
        aria-label="Cautio home"
        className="h-8 w-8 text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        <Logo className="h-8 w-8" />
      </Link>
      <nav className="flex gap-6 text-sm" aria-label="Main">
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
    </header>
  );
}
