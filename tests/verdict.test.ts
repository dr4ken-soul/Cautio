import { describe, expect, it } from 'vitest';
import { verdictFor, reasonsFor, type RowResult } from '@/lib/verdict';

const CASES: Array<[RowResult[], string | null]> = [
  [[], 'Clear'],
  [['Matched'], 'Clear'],
  [['Matched', 'Matched'], 'Clear'],
  [['Matched', 'Matched', 'Matched'], 'Clear'],
  [['Unclear'], 'Review'],
  [['Could not run'], 'Review'],
  [['Matched', 'Unclear', 'Matched'], 'Review'],
  [['Matched', 'Could not run', 'Matched'], 'Review'],
  [['Failed'], 'Stop'],
  [['Matched', 'Failed', 'Matched'], 'Stop'],
  [['Failed', 'Unclear'], 'Stop'],
  [['Failed', 'Could not run'], 'Stop'],
  [['Unclear', 'Unclear', 'Unclear'], 'Review'],
  [['Stopped'], null],
  [['Matched', 'Stopped'], null],
];

describe('verdictFor', () => {
  it.each(CASES)('%j -> %s', (rows, expected) => {
    expect(verdictFor(rows)).toBe(expected);
  });
});

describe('reasonsFor', () => {
  it('gives the no-risk reason only for Clear', () => {
    expect(reasonsFor(['Matched', 'Matched', 'Matched'])).toEqual([
      'No risks found in the details you pasted.',
    ]);
    expect(reasonsFor(['Matched', 'Unclear', 'Matched'])).toEqual([
      'We could not confirm this account, so please check the details.',
    ]);
    expect(reasonsFor(['Matched', 'Failed', 'Matched'])).toEqual([
      'The name does not match this account.',
    ]);
    expect(reasonsFor(['Failed', 'Unclear'])).toEqual([
      'The name does not match this account.',
      'We could not confirm this account, so please check the details.',
    ]);
  });
});
