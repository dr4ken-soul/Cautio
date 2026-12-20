import { describe, expect, it } from 'vitest';
import { toRow, formatDate } from '@/components/history-map';

describe('history mapping', () => {
  const saved = {
    id: '11111111-1111-4111-8111-111111111111',
    recipient_name: 'OLUWATOBILOBA AGBEDE',
    account_number: '8105673062',
    bank_name: 'OPAY 3',
    bank_code: '999992',
    amount: '100.00',
    currency: 'NGN',
    verdict: 'Clear',
    created_at: '2026-12-20T13:40:00.000Z',
  };

  it('maps database column names to the page fields', () => {
    const row = toRow(saved);
    expect(row.recipientName).toBe('OLUWATOBILOBA AGBEDE');
    expect(row.createdAt).toBe('2026-12-20T13:40:00.000Z');
    expect(row.bankName).toBe('OPAY 3');
    expect(row.verdict).toBe('Clear');
  });

  it('formats a real date and hides an invalid one', () => {
    expect(formatDate(saved.created_at)).not.toBe('');
    expect(formatDate('not-a-date')).toBe('');
    expect(formatDate('')).toBe('');
  });
});
