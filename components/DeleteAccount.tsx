'use client';

import { useState } from 'react';

export default function DeleteAccount({ email }: { email: string | null }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(false);
  const [pending, setPending] = useState(false);

  const remove = async () => {
    setPending(true);
    setError(false);
    try {
      const response = await fetch('/api/account', { method: 'DELETE' });
      if (!response.ok) throw new Error('delete failed');
      const { createClient } = await import('@/lib/supabase-browser');
      await createClient().auth.signOut();
      window.location.assign('/');
    } catch {
      setError(true);
      setPending(false);
    }
  };

  return (
    <div className="mt-12 w-full max-w-xl border border-ink/20 p-5 text-left">
      <p className="font-mono text-[13px] uppercase tracking-[0.12em]">Signed in as</p>
      <p className="mt-2 text-base">{email ?? 'Unknown email'}</p>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-6 text-sm underline underline-offset-4"
      >
        Delete account
      </button>
      {error && (
        <p role="alert" className="mt-3 text-sm text-stop">
          We could not delete your account. Try again.
        </p>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-account-title"
          className="fixed inset-0 z-20 flex items-center justify-center bg-ink/30 px-6"
          onKeyDown={(event) => {
            if (event.key === 'Escape') setOpen(false);
          }}
        >
          <div className="w-full max-w-sm border border-ink bg-paper p-6">
            <h2 id="delete-account-title" className="text-lg font-semibold">
              Delete your account?
            </h2>
            <p className="mt-2 text-sm text-ink/75">
              Delete your account and all saved checks? This cannot be undone.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={remove}
                disabled={pending}
                className="bg-ink px-4 py-3 text-sm text-paper disabled:opacity-50"
              >
                Delete
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-4 py-3 text-sm underline underline-offset-4"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
