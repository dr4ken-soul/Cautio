import { describe, expect, it } from 'vitest';
import { urgencyFor } from '@/lib/urgency';
import { parsePaymentText } from '@/lib/text-parse';
import { matchBankCode } from '@/lib/extract';
import { parseModelJson } from '@/lib/vision';
import { checkFields, normalizeAccountNumber, pastedAccountNumber } from '@/lib/fields';

describe('urgencyFor', () => {
  it.each(['Please send now', 'URGENT payment', 'last chance to pay', 'hurry up'])(
    'flags pressure wording: %s',
    (text) => {
      expect(urgencyFor(text)).toBe('present');
    },
  );

  it('leaves ordinary text alone', () => {
    expect(urgencyFor('Payment for the invoice dated Tuesday.')).toBe('none');
  });
});

describe('parsePaymentText', () => {
  it('reads an OPay-style alert', () => {
    const fields = parsePaymentText(
      'OPay transfer\nRecipient: Adeola Bank\nAccount: 0123456789\nBank: OPay\nAmount: NGN 2,500.00',
    );
    expect(fields.recipientName).toBe('Adeola Bank');
    expect(fields.accountNumber).toBe('0123456789');
    expect(fields.amount).toBe('2500.00');
    expect(fields.bankName).toMatch(/OPay/i);
  });

  it('leaves missing values null', () => {
    const fields = parsePaymentText('Paid on Tuesday.');
    expect(fields.accountNumber).toBeNull();
    expect(fields.amount).toBeNull();
    expect(fields.recipientName).toBe('');
  });
});

describe('matchBankCode', () => {
  const banks = [
    { code: '058', name: 'GTBank' },
    { code: '305', name: 'PAYCOM (OPAY)' },
    { code: '033', name: 'United Bank For Africa Plc' },
  ];

  it('matches an exact bank', () => {
    expect(matchBankCode(banks, 'GTBank')).toBe('058');
  });

  it('matches a contained bank name', () => {
    expect(matchBankCode(banks, 'OPay')).toBe('305');
  });

  it('returns null for an unknown bank', () => {
    expect(matchBankCode(banks, 'Imaginary Bank')).toBeNull();
  });
});

describe('parseModelJson', () => {
  it('reads a full model answer', () => {
    const fields = parseModelJson(
      '{"counterpartyName":"Adeola Bank","bankName":"OPay","accountNumber":"0123456789","accountNumberMasked":false,"amount":"2,500.00","currency":"NGN","date":"2026-12-16","status":"successful","transactionNumber":"T1"}',
    );
    expect(fields.accountNumber).toBe('0123456789');
    expect(fields.amount).toBe('2500.00');
    expect(fields.accountNumberMasked).toBe(false);
  });

  it('marks a masked account number', () => {
    const fields = parseModelJson(
      '{"counterpartyName":"Adeola Bank","accountNumber":"0123***789","accountNumberMasked":true}',
    );
    expect(fields.accountNumberMasked).toBe(true);
  });
});

describe('field checks', () => {
  it('accepts only 10-digit account numbers', () => {
    expect(normalizeAccountNumber('012-345-6789')).toBe('0123456789');
    expect(normalizeAccountNumber('123')).toBeNull();
  });

  it('reads a pasted 10-digit account number', () => {
    expect(pastedAccountNumber('Account Number: 8105673062')).toBe('8105673062');
    expect(pastedAccountNumber('8105673062')).toBe('8105673062');
    expect(pastedAccountNumber('no number here')).toBeNull();
  });

  it('reports Matched when all four fields are present', () => {
    expect(
      checkFields({
        recipientName: 'Adeola Bank',
        accountNumber: '0123456789',
        bankCode: '058',
        bankName: 'GTBank',
        amount: '2500.00',
        currency: 'NGN',
        accountNumberMasked: false,
        source: 'text',
      }),
    ).toBe('Matched');
  });
});
