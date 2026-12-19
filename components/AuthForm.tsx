'use client';

import { useState, type ReactNode } from 'react';

export default function AuthForm({
  heading,
  subline,
  submitLabel,
  googleLabel,
  children,
  footer,
  onSubmit,
  error,
  pending,
}: {
  heading: string;
  subline: string;
  submitLabel: string;
  googleLabel?: string;
  children?: ReactNode;
  footer?: ReactNode;
  onSubmit: (email: string, password: string) => Promise<void>;
  error: string | null;
  pending: boolean;
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void onSubmit(email, password);
      }}
      className="mt-12 w-full border border-ink/20 p-5 text-left focus-within:border-ink"
    >
      <h1 className="text-[40px] font-semibold leading-[44px] tracking-tight">{heading}</h1>
      <p className="mt-3 text-base leading-6 text-ink/75">{subline}</p>
      <label className="mt-6 block text-sm">
        Email
        <input
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="mt-2 block w-full border border-ink/20 bg-transparent px-3 py-3 font-mono text-[15px] focus-visible:outline-2 focus-visible:outline-ink"
        />
      </label>
      <label className="mt-4 block text-sm">
        Password
        <input
          type="password"
          required
          minLength={8}
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-2 block w-full border border-ink/20 bg-transparent px-3 py-3 font-mono text-[15px] focus-visible:outline-2 focus-visible:outline-ink"
        />
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-3 text-sm text-stop">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="mt-6 w-full bg-ink px-6 py-3.5 text-base font-medium text-paper transition-opacity duration-150 hover:opacity-90 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        {pending ? 'Checking account...' : submitLabel}
      </button>
      {googleLabel && (
        <button
          type="button"
          onClick={async () => {
            const { createClient } = await import('@/lib/supabase-browser');
            const supabase = createClient();
            await supabase.auth.signInWithOAuth({
              provider: 'google',
              options: { redirectTo: `${window.location.origin}/auth/callback?next=/app` },
            });
          }}
          className="mt-3 w-full border border-ink px-6 py-3.5 text-base font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {googleLabel}
        </button>
      )}
      {footer && <div className="mt-5 text-sm">{footer}</div>}
    </form>
  );
}
