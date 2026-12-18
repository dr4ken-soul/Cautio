import type { RowResult } from '@/lib/verdict';

export type LedgerRow = {
  label: string;
  result: RowResult | null;
  pending: boolean;
};

function toneFor(result: RowResult | null): string {
  if (result === 'Unclear' || result === 'Could not run') return 'text-review';
  if (result === 'Failed') return 'text-stop';
  if (result === 'Stopped') return 'text-ink/75';
  return 'text-ink';
}

export default function Ledger({
  rows,
  empty,
}: {
  rows: LedgerRow[];
  empty: boolean;
}) {
  if (empty) {
    return <p className="mt-6 text-center text-sm text-ink/75">Your checks will appear here</p>;
  }
  return (
    <ol aria-live="polite" className="mt-12 w-full max-w-xl divide-y divide-ink/15 border-y border-ink/15 text-left">
      {rows.map((row, index) => {
        const settled = row.result !== null;
        return (
          <li
            key={row.label}
            className={`flex items-baseline justify-between gap-4 py-4 font-mono text-[15px] leading-[22px] animate-[ledger-in_320ms_cubic-bezier(0.22,1,0.36,1)_both]`}
            style={{ animationDelay: `${settled ? index * 140 : 0}ms` }}
          >
            <span className="font-mono text-[13px] uppercase tracking-[0.12em]">
              {row.label}
            </span>
            <span
              className={`font-mono text-[15px] transition-colors duration-[160ms] ${
                row.result === 'Stopped' ? 'text-ink/75' : toneFor(row.result)
              }`}
            >
              {settled ? row.result : 'Pending'}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
