'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import SessionStatus from './SessionStatus';

export default function Header() {
  const pathname = usePathname();
  const inApp = pathname === '/app' || pathname.startsWith('/app/');
  const isLanding = pathname === '/';
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastY && y > 64) setHidden(true);
      else if (y < lastY) setHidden(false);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between border-b border-ink/15 px-6 pb-5 pt-[calc(1.25rem+env(safe-area-inset-top))] transition-transform duration-200 [@media(max-height:500px)]:py-3 ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <Link
        href="/"
        aria-label="Cautio home"
        className="h-8 w-8 text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        <Logo className="h-8 w-8" />
      </Link>
      <nav aria-label="Main" className="flex items-center gap-6 text-sm">
        {inApp ? (
          <>
            <Link href="/app" className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
              Check
            </Link>
            <Link href="/app/history" className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
              History
            </Link>
            <SessionStatus variant="app" />
          </>
        ) : (
          <>
            <Link href="/how-it-works" className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
              How it works
            </Link>
            <Link href="/privacy" className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
              Privacy
            </Link>
            {isLanding ? (
              <Link href="/app" className="underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                Check a payment
              </Link>
            ) : (
              <SessionStatus variant="public" />
            )}
          </>
        )}
      </nav>
    </header>
  );
}
