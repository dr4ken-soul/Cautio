import type { RowResult } from './verdict';

export type AccountCheckResult = 'match' | 'close_match' | 'no_match' | 'cannot_verify';

export type AccountCheckResponse = {
  result: AccountCheckResult;
  row: Extract<RowResult, 'Matched' | 'Unclear' | 'Failed' | 'Could not run'>;
  detail?: string;
  errorCode?: string;
};

export function rowForDidit(result: AccountCheckResult): AccountCheckResponse {
  switch (result) {
    case 'match':
      return { result, row: 'Matched' };
    case 'close_match':
      return { result, row: 'Unclear' };
    case 'no_match':
      return { result, row: 'Failed' };
    default:
      return { result: 'cannot_verify', row: 'Could not run' };
  }
}

export function normalizeName(value: string): string {
  return value
    .toUpperCase()
    .replace(/[^A-Z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function mapNames(
  expectedName: string,
  returnedName: string | null | undefined,
): AccountCheckResponse {
  if (!returnedName?.trim()) {
    return { result: 'cannot_verify', row: 'Could not run' };
  }
  const expected = normalizeName(expectedName);
  const returned = normalizeName(returnedName);
  if (!expected) return { result: 'cannot_verify', row: 'Could not run' };
  if (expected === returned) return { result: 'match', row: 'Matched' };
  const words = expected.split(' ').filter((word) => word.length >= 2);
  if (words.some((word) => returned.split(' ').includes(word))) {
    return { result: 'close_match', row: 'Unclear' };
  }
  return { result: 'no_match', row: 'Failed' };
}
