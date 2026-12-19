'use client';

import Link from 'next/link';
import { useState } from 'react';
import { createClient } from '@/lib/supabase-browser';
import AuthForm from '@/components/AuthForm';

export default function SignUpPage() {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);

  const signUp = async (email: string, password: string) => {
    setPending(true);
    setError(null);
    const supabase = createClient();
    const { error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=/app` },
    });
    setPending(false);
    if (authError) {
      setError(authError.message);
      return;
    }
    setSent(true);
  };

  return (
    <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-6 pb-24 pt-16 text-center sm:pt-24">
      {sent ? (
        <p role="status" className="mt-12 w-full border border-ink/20 p-5 text-left">
          Check your email to confirm your account.
        </p>
      ) : (
        <AuthForm
          heading="Create your account"
          subline="Save your checks and find them later. Sign up with an email address and password, or with Google."
          submitLabel="Create account"
          googleLabel="Continue with Google"
          onSubmit={signUp}
          error={error}
          pending={pending}
          footer={
            <Link href="/sign-in" className="underline-offset-4 hover:underline">
              Already have an account? Sign in
            </Link>
          }
        />
      )}
    </main>
  );
}
