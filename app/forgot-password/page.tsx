'use client';

import Link from 'next/link';
import { useState } from 'react';
import { createClient } from '@/lib/supabase-browser';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-6 pb-24 pt-16 text-center sm:pt-24">
      <form
        onSubmit={async (event) => {
          event.preventDefault();
          setError(null);
          const supabase = createClient();
          const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/auth/callback?type=recovery`,
          });
          if (resetError) {
            setError(resetError.message);
            return;
          }
          setSent(true);
        }}
        className="mt-12 w-full border border-ink/20 p-5 text-left focus-within:border-ink"
      >
        <h1 className="text-[40px] font-semibold leading-[44px] tracking-tight">
          Forgot your password?
        </h1>
        <label className="mt-6 block text-sm">
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 block w-full border border-ink/20 bg-transparent px-3 py-3 font-mono text-[15px] focus-visible:outline-2 focus-visible:outline-ink"
          />
        </label>
        {error && (
          <p role="alert" className="mt-3 text-sm text-stop">
            {error}
          </p>
        )}
        {sent ? (
          <p role="status" className="mt-4 text-sm">
            If an account exists for this email, a reset link is on its way.
          </p>
        ) : (
          <button
            type="submit"
            className="mt-6 w-full bg-ink px-6 py-3.5 text-base font-medium text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Send reset link
          </button>
        )}
        <p className="mt-5 text-sm">
          <Link href="/sign-in" className="underline-offset-4 hover:underline">
            Back to sign in
          </Link>
        </p>
      </form>
    </main>
  );
}
