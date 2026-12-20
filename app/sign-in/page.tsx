'use client';

import Link from 'next/link';
import { useState } from 'react';
import { createClient } from '@/lib/supabase-browser';
import AuthForm from '@/components/AuthForm';

export default function SignInPage() {
  const [error, setError] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    return new URLSearchParams(window.location.search).get('error') === 'expired_link'
      ? 'That link has expired or was already used. Sign in, or resend the confirmation from the sign-up page.'
      : null;
  });
  const [pending, setPending] = useState(false);

  const signIn = async (email: string, password: string) => {
    setPending(true);
    setError(null);
    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
    setPending(false);
    if (authError) {
      setError('That email and password do not match. Try again.');
      return;
    }
    const next = new URLSearchParams(window.location.search).get('next');
    window.location.assign(next && next.startsWith('/app') ? next : '/app');
  };

  return (
    <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-6 pb-24 pt-16 text-center sm:pt-24">
      <AuthForm
        heading="Sign in"
        subline="Sign in with your email and password, or with Google."
        submitLabel="Sign in"
        googleLabel="Continue with Google"
        onSubmit={signIn}
        error={error}
        pending={pending}
        footer={
          <div className="flex justify-between">
            <Link href="/forgot-password" className="underline-offset-4 hover:underline">
              Forgot password?
            </Link>
            <Link href="/sign-up" className="underline-offset-4 hover:underline">
              New user? Create an account
            </Link>
          </div>
        }
      />
    </main>
  );
}
