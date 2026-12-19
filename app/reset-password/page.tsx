'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase-browser';

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [ready, setReady] = useState<boolean | null>(null);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().then(({ data }) => setReady(Boolean(data.session)));
  }, []);

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    const supabase = createClient();
    const { error: updateError } = await supabase.auth.updateUser({ password });
    if (updateError) {
      setError('This reset link has expired. Request a new one.');
      return;
    }
    setDone(true);
    setTimeout(() => window.location.assign('/app'), 800);
  };

  if (ready === false) {
    return (
      <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-6 pb-24 pt-16 text-center sm:pt-24">
        <p role="alert" className="mt-12 w-full border border-ink/20 p-5 text-left">
          This reset link has expired. Request a new one.
        </p>
        <p className="mt-4 text-sm">
          <Link href="/forgot-password" className="underline-offset-4 hover:underline">
            Request a new link
          </Link>
        </p>
      </main>
    );
  }

  return (
    <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-6 pb-24 pt-16 text-center sm:pt-24">
      <form
        onSubmit={save}
        className="mt-12 w-full border border-ink/20 p-5 text-left focus-within:border-ink"
      >
        <h1 className="text-[40px] font-semibold leading-[44px] tracking-tight">
          Set a new password
        </h1>
        <label className="mt-6 block text-sm">
          New password
          <input
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-2 block w-full border border-ink/20 bg-transparent px-3 py-3 font-mono text-[15px] focus-visible:outline-2 focus-visible:outline-ink"
          />
        </label>
        {error && (
          <p role="alert" className="mt-3 text-sm text-stop">
            {error}
          </p>
        )}
        {done && (
          <p role="status" className="mt-3 text-sm">
            Password saved. Taking you to the check page.
          </p>
        )}
        <button
          type="submit"
          disabled={ready === null || done}
          className="mt-6 w-full bg-ink px-6 py-3.5 text-base font-medium text-paper disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Save new password
        </button>
      </form>
    </main>
  );
}
