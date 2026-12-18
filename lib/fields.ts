export type ExtractedFields = {
  recipientName: string | null;
  accountNumber: string | null;
  bankCode: string | null;
  bankName: string | null;
  amount: string | null;
  currency: string;
  accountNumberMasked: boolean;
  source: 'text' | 'image';
};

export type FieldCheck = 'Matched' | 'Unclear' | 'Failed';

export function cleanName(value: string | null | undefined): string {
  return (value ?? '').replace(/\s+/g, ' ').trim();
}

export function normalizeAccountNumber(value: string | null | undefined): string | null {
  const digits = (value ?? '').replace(/\D/g, '');
  return digits.length === 10 ? digits : null;
}

export function pastedAccountNumber(text: string): string | null {
  const labelled =
    text.match(/(?:account(?: number| no\.?)?|acct|a\/c)\s*[:\-]?\s*(\d{10})\b/i) ??
    text.match(/\b(\d{10})\b/);
  return labelled?.[1] ?? null;
}

export function normalizeAmount(value: string | null | undefined): string | null {
  if (!value) return null;
  const cleaned = value.replace(/[^0-9.]/g, '');
  if (!cleaned || !/^\d+(\.\d{1,2})?$/.test(cleaned)) return null;
  return cleaned;
}

export function checkFields(fields: ExtractedFields): FieldCheck {
  const name = cleanName(fields.recipientName);
  const account = normalizeAccountNumber(fields.accountNumber);
  const amount = normalizeAmount(fields.amount);
  const bank = fields.bankCode?.trim();

  const present = [name.length >= 2, Boolean(account), Boolean(amount), Boolean(bank)];
  const presentCount = present.filter(Boolean).length;

  if (presentCount === present.length) return 'Matched';
  if (presentCount <= 1) return 'Failed';
  return 'Unclear';
}

export function missingFieldMessage(fields: ExtractedFields): string | null {
  if (!normalizeAccountNumber(fields.accountNumber)) {
    return 'Paste the payment details or upload a file.';
  }
  if (!cleanName(fields.recipientName)) {
    return 'Paste the payment details or upload a file.';
  }
  if (!fields.bankCode) {
    return 'We could not read the bank. Choose the bank for this account.';
  }
  return null;
}
