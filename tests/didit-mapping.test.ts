import { describe, expect, it } from 'vitest';
import { mapNames, rowForDidit, normalizeName } from '@/lib/didit';

describe('rowForDidit', () => {
  it.each([
    ['match', 'Matched'],
    ['close_match', 'Unclear'],
    ['no_match', 'Failed'],
    ['cannot_verify', 'Could not run'],
  ] as const)('%s -> %s', (result, row) => {
    expect(rowForDidit(result).row).toBe(row);
  });
});

describe('mapNames', () => {
  it('normalises punctuation and case', () => {
    expect(normalizeName('  Adeola  O. Bank ')).toBe('ADEOLA O BANK');
  });

  it('matches an exact name', () => {
    expect(mapNames('Adeola Bank', 'ADEOLA BANK')).toEqual({ result: 'match', row: 'Matched' });
  });

  it('is close when one typed word appears', () => {
    expect(mapNames('Adeola Bank', 'Adeola O Bank').row).toBe('Unclear');
  });

  it('fails when no typed word appears', () => {
    expect(mapNames('Adeola Bank', 'Chinedu Okeke').row).toBe('Failed');
  });

  it('cannot verify without a returned name', () => {
    expect(mapNames('Adeola Bank', null).row).toBe('Could not run');
  });
});
