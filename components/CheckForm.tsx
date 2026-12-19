'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import banks from '@/data/banks.json';
import Illustration from './Illustration';
import Ledger, { type LedgerRow } from './Ledger';
import Verdict from './Verdict';
import SaveCheckButton from './SaveCheckButton';
import type { ExtractedFields } from '@/lib/fields';
import { pastedAccountNumber } from '@/lib/fields';
import { verdictFor, type RowResult } from '@/lib/verdict';

const ACCEPTED = 'image/*,application/pdf';
const EMPTY_ROWS: LedgerRow[] = [
  { label: 'Account name', result: null, pending: true },
  { label: 'Bank and amount', result: null, pending: true },
  { label: 'Urgency language', result: null, pending: true },
];

export default function CheckForm({ signedIn }: { signedIn: boolean }) {
  const [text, setText] = useState('');
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [rows, setRows] = useState<LedgerRow[]>([]);
  const [checkDone, setCheckDone] = useState(false);
  const [started, setStarted] = useState(false);
  const [offline, setOffline] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [bankChoice, setBankChoice] = useState('');
  const [showBankChoice, setShowBankChoice] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const checkIdRef = useRef(0);
  const prefilledRef = useRef(false);

  useEffect(() => {
    if (prefilledRef.current) return;
    const id = new URLSearchParams(window.location.search).get('id');
    if (!id) return;
    prefilledRef.current = true;
    fetch(`/api/history/${id}`, { cache: 'no-store' })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { check?: { recipientName: string; accountNumber: string; bankName: string; bankCode: string | null; amount: string; currency: string } } | null) => {
        const check = data?.check;
        if (!check) return;
        setText(
          `Recipient: ${check.recipientName}\nAccount: ${check.accountNumber}\nBank: ${check.bankName}\nAmount: ${check.currency} ${check.amount}`,
        );
        if (check.bankCode) setBankChoice(check.bankCode);
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    const onOffline = () => setOffline(true);
    const onOnline = () => setOffline(false);
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);
    return () => {
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('online', onOnline);
      abortRef.current?.abort();
    };
  }, []);

  const reset = useCallback(() => {
    checkIdRef.current += 1;
    abortRef.current?.abort();
    abortRef.current = null;
    setText('');
    setFileName(null);
    setFileError(null);
    setFormError(null);
    setNotice(null);
    setBankChoice('');
    setShowBankChoice(false);
    setLastSeen(null);
    setRunning(false);
    setRows([]);
    setCheckDone(false);
    setStarted(false);
  }, []);

  const [dragging, setDragging] = useState(false);
  const [removeDialog, setRemoveDialog] = useState(false);
  const [lastSeen, setLastSeen] = useState<ExtractedFields | null>(null);
  const dropRef = useRef<HTMLLabelElement | null>(null);

  useEffect(() => {
    const node = dropRef.current;
    if (!node) return;
    const prevent = (event: DragEvent) => {
      event.preventDefault();
      event.stopPropagation();
    };
    const onDragOver = (event: DragEvent) => {
      prevent(event);
      if (!running) setDragging(true);
    };
    const onDragLeave = (event: DragEvent) => {
      prevent(event);
      if (!node.contains(event.relatedTarget as Node | null)) setDragging(false);
    };
    const onDrop = (event: DragEvent) => {
      prevent(event);
      setDragging(false);
      if (running) return;
      const file = event.dataTransfer?.files?.[0] ?? null;
      if (file) {
        handleFile(file);
        if (fileInputRef.current) fileInputRef.current.files = event.dataTransfer?.files ?? null;
      }
    };
    node.addEventListener('dragover', onDragOver);
    node.addEventListener('dragleave', onDragLeave);
    node.addEventListener('drop', onDrop);
    return () => {
      node.removeEventListener('dragover', onDragOver);
      node.removeEventListener('dragleave', onDragLeave);
      node.removeEventListener('drop', onDrop);
    };
  });

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFile = (file: File | null) => {
    setFileError(null);
    if (!file) {
      setFileName(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    if (fileInputRef.current && !fileInputRef.current.files?.length) {
      const transfer = new DataTransfer();
      transfer.items.add(file);
      fileInputRef.current.files = transfer.files;
    }
    setFileName(file.name);
    if (file.size > 10 * 1024 * 1024) {
      setFileError('That file is too large. Upload up to 10 MB.');
      return;
    }
    if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
      setFileError('We could not read this file. Try a clearer image or a PDF.');
    }
    if (file.type === 'application/pdf') {
      setNotice('PDF files are read for their text. A screenshot is more reliable for alerts.');
    } else {
      setNotice(null);
    }
  };

  const runCheck = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (running) return;
    if (!text.trim() && !fileName) {
      setFormError('Paste the payment details or upload a file.');
      return;
    }
    if (!navigator.onLine) {
      setOffline(true);
      return;
    }

    setFormError(null);
    setNotice(null);
    setOffline(false);
    setStarted(true);
    setRunning(true);
    setCheckDone(false);
    setRows(EMPTY_ROWS);
    verdictId.current = crypto.randomUUID();

    const id = ++checkIdRef.current;
    const controller = new AbortController();
    abortRef.current = controller;
    const settled: RowResult[] = [];
    const settle = (index: number, result: RowResult) => {
      settled[index] = result;
      setRows((prev) =>
        prev.map((row, i) => (i === index ? { ...row, result, pending: false } : row)),
      );
    };

    try {
      let fields: ExtractedFields;
      try {
        fields = await extractValues(controller, text, fileName);
      } catch (error) {
        if (isAbortError(error)) throw error;
        if (id === checkIdRef.current) {
          settle(0, 'Could not run');
          settle(1, 'Unclear');
          settle(2, 'Unclear');
          setFormError('We could not read this file. Try a clearer image or a PDF.');
          setRunning(false);
          setCheckDone(true);
        }
        return;
      }
      if (id !== checkIdRef.current) return;

      fields = mergeFields(fields, lastSeen);
      setLastSeen(fields);

      if (fields.accountNumberMasked) {
        const pasted = pastedAccountNumber(text);
        if (pasted) {
          fields = { ...fields, accountNumber: pasted, accountNumberMasked: false };
          setNotice(null);
        }
      }

      if (fields.accountNumberMasked) {
        setNotice(
          'This screenshot hides part of the account number. Paste the full 10-digit number to check the account name.',
        );
        settle(0, 'Could not run');
        settle(1, 'Unclear');
        const effectiveBankMasked = fields.bankCode || bankChoice || null;
        if (!effectiveBankMasked) {
          setShowBankChoice(true);
        }
      } else {
        const present = [
          Boolean(fields.recipientName?.length),
          Boolean(fields.accountNumber),
          Boolean(fields.bankCode),
          Boolean(fields.amount),
        ].filter(Boolean).length;
        settle(1, present === 4 ? 'Matched' : present >= 2 ? 'Unclear' : 'Failed');

        const effectiveBank = fields.bankCode || bankChoice || null;
        if (!effectiveBank) {
          setShowBankChoice(true);
          setNotice('We could not read the bank. Choose the bank for this account.');
          settle(0, 'Could not run');
        } else if (!fields.recipientName || !fields.accountNumber) {
          settle(0, 'Could not run');
          if (!fields.recipientName) {
            setNotice('We could not read the account name. Paste the payment details as text.');
          }
        } else {
          const account = await accountWithRetry(
            controller,
            fields.recipientName,
            fields.accountNumber,
            effectiveBank,
          );
          if (id !== checkIdRef.current) return;
          settle(0, account);
        }
      }

      if (id !== checkIdRef.current) return;
      try {
        const urgency = await withTimeout(
          (signal) =>
            fetch('/api/check/urgency', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ text: text.trim().slice(0, 4000) }),
              signal,
            }),
          20_000,
          controller,
        );
        if (!urgency.ok) throw new Error('urgency failed');
        const data = (await urgency.json()) as { row: RowResult };
        if (id === checkIdRef.current) settle(2, data.row);
      } catch (error) {
        if (isAbortError(error)) throw error;
        if (id === checkIdRef.current) settle(2, 'Unclear');
      }

      if (id === checkIdRef.current) {
        setRunning(false);
        setCheckDone(true);
        abortRef.current = null;
      }
    } catch (error) {
      if (isAbortError(error) || controller.signal.aborted) {
        if (id === checkIdRef.current) {
          setRows((prev) =>
            prev.map((row) =>
              row.result === null
                ? { ...row, result: 'Stopped' as const, pending: false }
                : row,
            ),
          );
          setRunning(false);
          abortRef.current = null;
        }
        return;
      }
      if (id === checkIdRef.current) {
        setOffline(!navigator.onLine);
        if (navigator.onLine) {
          setFormError('Something went wrong. Your details are kept, so try again.');
        }
        setRunning(false);
      }
    }
  };

  const cancel = () => {
    if (!running) return;
    checkIdRef.current += 1;
    abortRef.current?.abort();
    abortRef.current = null;
    setRows((prev) =>
      prev.map((row) =>
        row.result === null ? { ...row, result: 'Stopped' as const, pending: false } : row,
      ),
    );
    setRunning(false);
  };

  const settledRows = rows
    .filter((row) => row.result !== null)
    .map((row) => row.result as RowResult);

  const verdictWord = verdictFor(settledRows);
  const verdictId = useRef<string>(crypto.randomUUID());
  const savePayload =
    checkDone && !running && verdictWord && lastSeen
      ? {
          clientId: verdictId.current,
          recipientName: lastSeen.recipientName ?? '',
          accountNumber: lastSeen.accountNumber ?? '',
          bankName: lastSeen.bankName ?? '',
          bankCode: lastSeen.bankCode,
          amount: lastSeen.amount ?? '',
          currency: lastSeen.currency,
          verdict: verdictWord,
        }
      : null;

  const hasProgress = started && !running && !checkDone && rows.some((row) => row.result !== null);

  return (
    <>
      <Illustration visible={!started} />

      {hasProgress && (
        <p role="status" className="mt-8 w-full max-w-xl border border-ink/20 px-4 py-3 text-left text-sm">
          Add the missing details above, then press Check payment again.
        </p>
      )}

      <form
        onSubmit={runCheck}
        className="mt-12 w-full border border-ink/20 p-5 text-left focus-within:border-ink"
      >
        <textarea
          aria-label="Payment details"
          placeholder="Paste the payment details"
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={4}
          className="block w-full resize-none bg-transparent font-mono text-[15px] leading-[22px] outline-none focus-visible:outline-2 focus-visible:outline-ink"
        />
        <label
          ref={dropRef}
          className={`mt-4 flex cursor-pointer items-center justify-center border border-dashed px-4 py-4 text-sm transition-colors duration-[140ms] ${
            dragging ? 'border-ink bg-ink/5' : 'border-ink/40 hover:border-ink'
          } focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept={ACCEPTED}
            disabled={running}
            onChange={(event) => handleFile(event.target.files?.[0] ?? null)}
            className="sr-only"
          />
          <span className="truncate">{fileName || 'Choose a screenshot or PDF'}</span>
        </label>
        {fileName && (
          <button
            type="button"
            onClick={() => setRemoveDialog(true)}
            className="mt-2 text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Remove file
          </button>
        )}

        {showBankChoice && (
          <label className="mt-4 block text-sm">
            Bank
            <select
              value={bankChoice}
              onChange={(event) => setBankChoice(event.target.value)}
              className="mt-2 block w-full border border-ink/20 bg-paper px-3 py-3 font-mono text-[13px] focus-visible:outline-2 focus-visible:outline-ink"
            >
              <option value="">Choose the bank</option>
              {banks.map((bank) => (
                <option key={`${bank.code}-${bank.name}`} value={bank.code}>
                  {bank.name} ({bank.code})
                </option>
              ))}
            </select>
          </label>
        )}

        {fileError && (
          <p role="alert" className="mt-3 text-sm text-stop">
            {fileError}
          </p>
        )}
        {formError && (
          <p role="alert" className="mt-3 text-sm text-stop">
            {formError}
          </p>
        )}
        {notice && (
          <p role="alert" className="mt-3 text-sm text-review">
            {notice}
          </p>
        )}

        <button
          type="submit"
          disabled={running}
          className="mt-6 w-full bg-ink px-6 py-3.5 text-base font-medium text-paper transition-opacity duration-150 hover:opacity-90 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Check payment
        </button>
        {running && (
          <button
            type="button"
            onClick={cancel}
            className="mt-3 text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Cancel check
          </button>
        )}
        {checkDone && !running && (
          <button
            type="button"
            onClick={reset}
            className="mt-3 text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Clear
          </button>
        )}
      </form>

      {offline && (
        <p role="status" className="mt-6 border border-ink/20 px-4 py-3 text-sm">
          You are offline. Your details are kept, so try again when you are back online.
        </p>
      )}

      <Ledger rows={rows} empty={!started} />
      {checkDone && !running && <Verdict rows={settledRows} />}
      {savePayload && <SaveCheckButton check={savePayload} signedIn={signedIn} />}
      {hasProgress && <button
        type="button"
        onClick={reset}
        className="mt-6 text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        Clear
      </button>}

      {removeDialog && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="remove-file-title"
          className="fixed inset-0 z-20 flex items-center justify-center bg-ink/30 px-6"
        >
          <div className="w-full max-w-sm border border-ink bg-paper p-6 text-left">
            <h2 id="remove-file-title" className="text-lg font-semibold">
              Remove this file?
            </h2>
            <p className="mt-2 text-sm text-ink/75">{fileName} will be removed from this check.</p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  handleFile(null);
                  setRemoveDialog(false);
                }}
                className="bg-ink px-4 py-3 text-sm font-medium text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                Remove file
              </button>
              <button
                type="button"
                onClick={() => setRemoveDialog(false)}
                className="px-4 py-3 text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                Keep file
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

async function extractValues(
  controller: AbortController,
  text: string,
  fileName: string | null,
): Promise<ExtractedFields> {
  if (fileName) {
    const input = document.querySelector<HTMLInputElement>('input[type="file"]');
    const file = input?.files?.[0];
    if (!file) throw new Error('no file');
    const form = new FormData();
    form.append('file', file);
    if (text.trim()) form.append('text', text.trim().slice(0, 4000));
    const response = await fetch('/api/extract', {
      method: 'POST',
      body: form,
      signal: controller.signal,
    });
    if (!response.ok) throw new Error('extract failed');
    return (await response.json()) as ExtractedFields;
  }
  const response = await fetch('/api/extract', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: text.trim().slice(0, 4000) }),
    signal: controller.signal,
  });
  if (!response.ok) throw new Error('extract failed');
  return (await response.json()) as ExtractedFields;
}

async function accountWithRetry(
  controller: AbortController,
  name: string,
  accountNumber: string,
  bankCode: string,
): Promise<RowResult> {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await withTimeout(
        (signal) =>
          fetch('/api/check/account', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ recipientName: name, accountNumber, bankCode }),
            signal,
          }),
        15_000,
        controller,
      );
      if (!response.ok) continue;
      const data = (await response.json()) as { row: RowResult };
      if (data.row !== 'Could not run') return data.row;
    } catch (error) {
      if (isAbortError(error)) throw error;
    }
  }
  return 'Could not run';
}

async function withTimeout(
  request: (signal: AbortSignal) => Promise<Response>,
  ms: number,
  controller: AbortController,
): Promise<Response> {
  const timer = new AbortController();
  const onAbort = () => timer.abort();
  controller.signal.addEventListener('abort', onAbort, { once: true });
  const timeout = setTimeout(() => timer.abort(), ms);
  try {
    return await request(timer.signal);
  } finally {
    clearTimeout(timeout);
    controller.signal.removeEventListener('abort', onAbort);
  }
}

function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError';
}

export function mergeFields(
  current: ExtractedFields,
  previous: ExtractedFields | null,
): ExtractedFields {
  if (!previous) return current;
  return {
    ...current,
    recipientName: current.recipientName ?? previous.recipientName,
    accountNumber: current.accountNumber ?? previous.accountNumber,
    bankCode: current.bankCode ?? previous.bankCode,
    bankName: current.bankName ?? previous.bankName,
    amount: current.amount ?? previous.amount,
    currency: current.currency ?? previous.currency,
    accountNumberMasked: current.accountNumberMasked,
  };
}
