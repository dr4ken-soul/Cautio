import type { RowResult, Verdict } from '@/lib/verdict';
import { verdictFor, reasonsFor } from '@/lib/verdict';

const TONE: Record<Verdict, string> = {
  Clear: 'text-clear',
  Review: 'text-review',
  Stop: 'text-stop',
};

export default function Verdict({ rows }: { rows: RowResult[] }) {
  const verdict = verdictFor(rows);
  if (!verdict) return null;
  const reasons = reasonsFor(rows);
  return (
    <div role="status" aria-live="polite">
      <p
        className={`mt-10 animate-[verdict-in_240ms_ease-out_both] text-[48px] font-semibold leading-[52px] tracking-tight ${TONE[verdict]}`}
      >
        {verdict}
      </p>
      <ul className="mt-4 max-w-xl space-y-2 text-left text-base leading-6">
        {reasons.map((reason) => (
          <li key={reason}>{reason}</li>
        ))}
      </ul>
    </div>
  );
}
