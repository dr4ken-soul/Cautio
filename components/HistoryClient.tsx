'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { SavedCheck } from '@/components/SaveCheckButton';

type Row = SavedCheck & {
  id: string;
  createdAt: string;
};

const TONE: Record<string, string> = {
  Clear: 'text-clear',
  Review: 'text-review',
  Stop: 'text-stop',
};

export default function HistoryClient() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Row | null>(null);
  const [deleteError, setDeleteError] = useState(false);

  const load = async (pageIndex: number, append: boolean) => {
    setError(false);
    if (append) setLoadingMore(true);
    try {
      const response = await fetch(`/api/history?page=${pageIndex}`, { cache: 'no-store' });
      if (!response.ok) throw new Error('load failed');
      const data = (await response.json()) as { checks: Row[]; hasMore: boolean };
      setRows((previous) => (append ? [...(previous ?? []), ...data.checks] : data.checks));
      setHasMore(data.hasMore);
    } catch {
      setError(true);
      if (!append) setRows([]);
    } finally {
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    void load(0, false);
  }, []);

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('id');
    if (id) setSelected(id);
  }, []);

  const select = (id: string) => {
    setSelected(id);
    window.history.replaceState(null, '', `/app/history?id=${id}`);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleteError(false);
    const response = await fetch(`/api/history/${deleteTarget.id}`, { method: 'DELETE' });
    if (!response.ok) {
      setDeleteError(true);
      return;
    }
    setRows((previous) => (previous ?? []).filter((row) => row.id !== deleteTarget.id));
    if (selected === deleteTarget.id) setSelected(null);
    setDeleteTarget(null);
  };

  const current = rows?.find((row) => row.id === selected) ?? null;

  if (rows === null) {
    return <p className="mt-12 text-sm text-ink/75">Loading your saved checks...</p>;
  }
  if (error && rows.length === 0) {
    return (
      <div className="mt-12 text-sm">
        <p role="alert">We could not load your checks. Try again.</p>
        <button type="button" onClick={() => void load(0, false)} className="mt-3 underline underline-offset-4">
          Try again
        </button>
      </div>
    );
  }
  if (rows.length === 0) {
    return (
      <p className="mt-12 text-sm text-ink/75">
        No saved checks yet. Save a check from the check page to see it here.
      </p>
    );
  }

  return (
    <div className="mt-12 grid w-full gap-8 text-left lg:grid-cols-[1fr_1fr]">
      <div className="border-y border-ink/15">
        <ul className="divide-y divide-ink/15">
          {rows.map((row) => (
            <li key={row.id}>
              <button
                type="button"
                onClick={() => select(row.id)}
                aria-pressed={selected === row.id}
                className={`flex w-full items-baseline justify-between gap-4 px-2 py-4 text-left focus-visible:outline-2 focus-visible:outline-ink ${
                  selected === row.id ? 'border-l-2 border-ink pl-3' : ''
                }`}
              >
                <span className="min-w-0">
                  <span className="block truncate font-medium">{row.recipientName}</span>
                  <span className="block font-mono text-[13px] text-ink/75">
                    {new Date(row.createdAt).toLocaleString()} · {row.bankName} · {row.currency}{' '}
                    {row.amount}
                  </span>
                </span>
                <span className={`font-mono text-[13px] uppercase tracking-[0.12em] ${TONE[row.verdict] ?? ''}`}>
                  {row.verdict}
                </span>
              </button>
            </li>
          ))}
        </ul>
        {hasMore && (
          <button
            type="button"
            disabled={loadingMore}
            onClick={() => {
              const nextPage = page + 1;
              setPage(nextPage);
              void load(nextPage, true);
            }}
            className="w-full py-4 text-sm underline underline-offset-4 disabled:opacity-50"
          >
            {loadingMore ? 'Loading...' : 'Load more'}
          </button>
        )}
      </div>
      <div className="border border-ink/20 p-5">
        {current ? (
          <>
            <p className={`text-3xl font-semibold tracking-tight ${TONE[current.verdict] ?? ''}`}>
              {current.verdict}
            </p>
            <dl className="mt-4 space-y-2 font-mono text-[15px]">
              <div><dt className="inline text-ink/75">Name: </dt><dd className="inline">{current.recipientName}</dd></div>
              <div><dt className="inline text-ink/75">Account: </dt><dd className="inline">{current.accountNumber}</dd></div>
              <div><dt className="inline text-ink/75">Bank: </dt><dd className="inline">{current.bankName}</dd></div>
              <div><dt className="inline text-ink/75">Amount: </dt><dd className="inline">{current.currency} {current.amount}</dd></div>
              <div><dt className="inline text-ink/75">Saved: </dt><dd className="inline">{new Date(current.createdAt).toLocaleString()}</dd></div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href={`/app?id=${current.id}`}
                className="text-sm underline underline-offset-4"
              >
                Check again
              </Link>
              <button
                type="button"
                onClick={() => setDeleteTarget(current)}
                className="text-sm underline underline-offset-4"
              >
                Delete
              </button>
            </div>
            {deleteError && (
              <p role="alert" className="mt-3 text-sm text-stop">
                We could not delete this check. Try again.
              </p>
            )}
          </>
        ) : (
          <p className="text-sm text-ink/75">Select a saved check to see its details.</p>
        )}
      </div>

      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-title"
          className="fixed inset-0 z-20 flex items-center justify-center bg-ink/30 px-6"
          onKeyDown={(event) => {
            if (event.key === 'Escape') setDeleteTarget(null);
          }}
        >
          <div className="w-full max-w-sm border border-ink bg-paper p-6">
            <h2 id="delete-title" className="text-lg font-semibold">Delete this check?</h2>
            <p className="mt-2 text-sm text-ink/75">It will be removed from your history.</p>
            <div className="mt-6 flex gap-3">
              <button type="button" onClick={confirmDelete} className="bg-ink px-4 py-3 text-sm text-paper">
                Delete
              </button>
              <button type="button" onClick={() => setDeleteTarget(null)} className="px-4 py-3 text-sm underline underline-offset-4">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
