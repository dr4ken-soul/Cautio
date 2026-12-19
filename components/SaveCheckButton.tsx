'use client';

import { useState } from 'react';
import type { RowResult, Verdict as VerdictWord } from '@/lib/verdict';

type SavedCheck = {
  clientId: string;
  recipientName: string;
  accountNumber: string;
  bankName: string;
  bankCode: string | null;
  amount: string;
  currency: string;
  verdict: VerdictWord;
};

export default function SaveCheckButton({
  check,
  signedIn,
}: {
  check: SavedCheck;
  signedIn: boolean;
}) {
  const [state, setState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [toast, setToast] = useState(false);

  if (!signedIn) {
    return (
      <a
        href="/sign-in?next=/app"
        className="mt-4 inline-block text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        Sign in to save checks
      </a>
    );
  }

  const save = async () => {
    if (state === 'saving' || state === 'saved') return;
    setState('saving');
    try {
      const response = await fetch('/api/history', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(check),
      });
      if (!response.ok) throw new Error('save failed');
      setState('saved');
      setToast(true);
      setTimeout(() => setToast(false), 2400);
    } catch {
      setState('error');
    }
  };

  return (
    <div className="mt-4 text-left">
      <button
        type="button"
        onClick={save}
        disabled={state === 'saving' || state === 'saved'}
        className="text-sm underline underline-offset-4 disabled:no-underline disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        {state === 'saved' ? 'Saved' : state === 'saving' ? 'Saving...' : 'Save check'}
      </button>
      {state === 'error' && (
        <p role="alert" className="mt-2 text-sm text-stop">
          We could not save this check. Try again.
        </p>
      )}
      {toast && (
        <p role="status" className="mt-2 text-sm text-clear">
          Saved to your history
        </p>
      )}
    </div>
  );
}

export type { SavedCheck, RowResult };
