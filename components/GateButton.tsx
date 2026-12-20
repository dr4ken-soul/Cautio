'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function GateButton() {
  const [open, setOpen] = useState(false);
  const [checking, setChecking] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const router = useRouter();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const start = async () => {
    setChecking(true);
    try {
      const response = await fetch('/api/auth/session', { cache: 'no-store' });
      const data = (await response.json()) as { authenticated: boolean };
      if (data.authenticated) {
        router.push('/app');
        return;
      }
    } catch {
      // Treat a failed check as signed out.
    }
    setChecking(false);
    setOpen(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={start}
        disabled={checking}
        className="mt-8 bg-ink px-6 py-3.5 text-base font-medium text-paper transition-opacity duration-150 hover:opacity-90 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        {checking ? 'Checking account...' : 'Check a payment'}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="gate-title"
        onCancel={() => setOpen(false)}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setOpen(false);
        }}
        className="m-auto w-[min(420px,calc(100vw-2rem))] border border-ink bg-paper p-6 text-left text-ink backdrop:bg-ink/30"
      >
        <h2 id="gate-title" className="text-2xl font-semibold tracking-tight">
          Sign in to check a payment
        </h2>
        <p className="mt-3 text-base leading-6 text-ink/75">
          Create an account or sign in to use the check tool and save your checks.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <Link
            href="/sign-up?next=/app"
            autoFocus
            className="bg-ink px-6 py-3.5 text-center text-base font-medium text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Create account
          </Link>
          <Link
            href="/sign-in?next=/app"
            className="border border-ink px-6 py-3.5 text-center text-base font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Sign in
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="py-2 text-sm underline underline-offset-4"
          >
            Not now
          </button>
        </div>
      </dialog>
    </>
  );
}
