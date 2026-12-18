'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import banks from '@/data/banks.json';
import Illustration from './Illustration';
import Ledger, { type LedgerRow } from './Ledger';
import Verdict from './Verdict';
import type { ExtractedFields } from '@/lib/fields';
import type { RowResult } from '@/lib/verdict';

const ACCEPTED = 'image/*,application/pdf';
const EMPTY_ROWS: LedgerRow[] = [
  { label: 'Account name', result: null, pending: true },
  { label: 'Bank and amount', result: null, pending: true },
  { label: 'Urgency language', result: null, pending: true },
];

export default function CheckForm() {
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
    setRunning(false);
    setRows([]);
    setCheckDone(false);
    setStarted(false);
  }, []);

  const handleFile = (file: File | null) => {
    setFileError(null);
    if (!file) {
      setFileName(null);
      return;
    }
    setFileName(file.name);
    if (file.size > 10 * 1024 * 1024) {
      setFileError('That file is too large. Upload up to 10 MB.');
      return;
    }
    if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
      setFileError('We could not read this file. Try a clearer image or a PDF.');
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

      if (fields.accountNumberMasked) {
        setNotice(
          'This screenshot hides part of the account number. Paste the full 10-digit number to check the account name.',
        );
        settle(0, 'Could not run');
        settle(1, 'Unclear');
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
        const urgency = await fetch('/api/check/urgency', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: text.trim().slice(0, 4000) }),
          signal: controller.signal,
        });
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

  return (
    <>
      <Illustration visible={!started} />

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
        <label className="mt-4 flex cursor-pointer items-center justify-center border border-dashed border-ink/40 px-4 py-4 text-sm hover:border-ink focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink">
          <input
            type="file"
            accept={ACCEPTED}
            disabled={running}
            onChange={(event) => handleFile(event.target.files?.[0] ?? null)}
            className="sr-only"
          />
          <span className="truncate">{fileName || 'Choose a screenshot or PDF'}</span>
        </label>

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
      const response = await fetch('/api/check/account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recipientName: name, accountNumber, bankCode }),
        signal: controller.signal,
      });
      if (!response.ok) continue;
      const data = (await response.json()) as { row: RowResult };
      if (data.row !== 'Could not run') return data.row;
    } catch (error) {
      if (isAbortError(error)) throw error;
    }
  }
  return 'Could not run';
}

function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError';
}
