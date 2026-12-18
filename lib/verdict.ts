export type RowResult =
  | 'Matched'
  | 'Unclear'
  | 'Failed'
  | 'Could not run'
  | 'Stopped';

export type Verdict = 'Clear' | 'Review' | 'Stop';

export function verdictFor(rows: RowResult[]): Verdict | null {
  if (rows.some((row) => row === 'Stopped')) return null;
  if (rows.includes('Failed')) return 'Stop';
  if (rows.some((row) => row === 'Unclear' || row === 'Could not run')) {
    return 'Review';
  }
  return 'Clear';
}

export function reasonsFor(rows: RowResult[]): string[] {
  const reasons: string[] = [];
  if (rows.includes('Failed')) {
    reasons.push('The name does not match this account.');
  }
  if (rows.some((row) => row === 'Unclear' || row === 'Could not run')) {
    reasons.push('We could not confirm this account, so please check the details.');
  }
  if (verdictFor(rows) === 'Clear') {
    reasons.push('No risks found in the details you pasted.');
  }
  return reasons;
}
