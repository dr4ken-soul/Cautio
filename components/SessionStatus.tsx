'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { createClient } from '@/lib/supabase-browser';

type Session = { authenticated: boolean; provider: string | null };

export default function SessionStatus({ variant }: { variant: 'public' | 'app' }) {
  const [session, setSession] = useState<Session | null>(null);
  const [signingOut, setSigningOut] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let active = true;
    const load = () => {
      fetch('/api/auth/session', { cache: 'no-store' })
        .then((response) => (response.ok ? response.json() : { authenticated: false, provider: null }))
        .then((data: Session) => {
          if (active) setSession(data);
        })
        .catch(() => {
          if (active) setSession((previous) => previous ?? { authenticated: false, provider: null });
        });
    };
    load();
    const onFocus = () => load();
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onFocus);
    return () => {
      active = false;
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onFocus);
    };
  }, [pathname]);

  const signOut = async () => {
    setSigningOut(true);
    const supabase = createClient();
    await supabase.auth.signOut();
    const response = await fetch('/api/auth/session', { cache: 'no-store' });
    const data = (await response.json()) as Session;
    setSession(data);
    setSigningOut(false);
    if (!data.authenticated) window.location.assign('/');
  };

  if (!session) {
    return (
      <span className="font-mono text-[13px] leading-[18px] uppercase tracking-[0.12em] text-ink/75">
        Checking account...
      </span>
    );
  }

  if (!session.authenticated) {
    if (variant === 'app') {
      return (
        <Link href="/sign-in" className="underline-offset-4 hover:underline">
          Sign in
        </Link>
      );
    }
    return (
      <>
        <Link href="/sign-in" className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
          Sign in
        </Link>
        <Link href="/sign-up" className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
          Sign up
        </Link>
      </>
    );
  }

  return (
    <>
      <span className="font-mono text-[13px] leading-[18px] uppercase tracking-[0.12em]">
        Account connected
      </span>
      <Link href="/app/account" className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
        Account
      </Link>
      <button
        type="button"
        onClick={signOut}
        disabled={signingOut}
        className="underline-offset-4 hover:underline disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        Sign out
      </button>
    </>
  );
}
