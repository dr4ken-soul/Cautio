'use client';

import Link from 'next/link';
import { useState } from 'react';
import { createClient } from '@/lib/supabase-browser';
import AuthForm from '@/components/AuthForm';

export default function SignUpPage() {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sentEmail, setSentEmail] = useState('');
  const [resendState, setResendState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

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
      setError(
        /rate limit/i.test(authError.message)
          ? 'Too many emails were sent. Wait a few minutes, then try again or resend the confirmation.'
          : authError.message,
      );
      return;
    }
    setSentEmail(email);
    setSent(true);
  };

  const resend = async () => {
    setResendState('sending');
    const supabase = createClient();
    const { error: resendError } = await supabase.auth.resend({
      type: 'signup',
      email: sentEmail,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=/app` },
    });
    setResendState(resendError ? 'error' : 'sent');
  };

  return (
    <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-6 pb-24 pt-16 text-center sm:pt-24">
      {sent ? (
        <div className="mt-12 w-full border border-ink/20 p-5 text-left">
          <p role="status">Check your email to confirm your account.</p>
          <p className="mt-2 text-sm text-ink/75">
            The link expires, so use it soon. If it did not arrive, check spam, then resend it.
          </p>
          <button
            type="button"
            onClick={resend}
            disabled={resendState === 'sending' || resendState === 'sent'}
            className="mt-4 text-sm underline underline-offset-4 disabled:opacity-60"
          >
            {resendState === 'sending'
              ? 'Sending...'
              : resendState === 'sent'
                ? 'Confirmation email sent again'
                : 'Resend confirmation email'}
          </button>
          {resendState === 'error' && (
            <p role="alert" className="mt-2 text-sm text-stop">
              We could not resend it. Wait a few minutes and try again.
            </p>
          )}
        </div>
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
