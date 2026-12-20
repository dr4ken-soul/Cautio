export type SavedRow = {
  id: string;
  recipient_name: string;
  account_number: string;
  bank_name: string;
  bank_code: string | null;
  amount: string;
  currency: string;
  verdict: string;
  created_at: string;
};

export type Row = {
  id: string;
  recipientName: string;
  accountNumber: string;
  bankName: string;
  bankCode: string | null;
  amount: string;
  currency: string;
  verdict: string;
  createdAt: string;
};

export function toRow(saved: SavedRow): Row {
  return {
    id: saved.id,
    recipientName: saved.recipient_name,
    accountNumber: saved.account_number,
    bankName: saved.bank_name,
    bankCode: saved.bank_code,
    amount: saved.amount,
    currency: saved.currency,
    verdict: saved.verdict,
    createdAt: saved.created_at,
  };
}

export function formatDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleString();
}
