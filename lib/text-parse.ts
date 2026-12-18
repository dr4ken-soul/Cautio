import { cleanName, normalizeAccountNumber, normalizeAmount } from './fields';

export type TextFields = {
  recipientName: string;
  accountNumber: string | null;
  bankName: string | null;
  amount: string | null;
  currency: 'NGN';
};

const BANK_SUFFIX =
  '(?:Bank|MFB|Microfinance Bank|Fintech|Payment Service Bank|PSB|Merchant Bank|Mortgage Bank)?';
void BANK_SUFFIX;

export function parsePaymentText(text: string): TextFields {
  const namePatterns = [
    /(?:recipient|beneficiary|account name|to)\s*[:\-]\s*([A-Za-z][A-Za-z .'-]{1,80})/i,
    /transfer(?:red)? to\s+([A-Za-z][A-Za-z .'-]{1,80})/i,
  ];
  const nameLine = text.split('\n').find((l) =>
    /recipient|beneficiary|account name|transfer(?:red)? to/i.test(l),
  );
  let recipientName = '';
  if (nameLine) {
    for (const pattern of namePatterns) {
      const match = nameLine.match(pattern);
      if (match?.[1]) {
        const candidate = cleanName(match[1].replace(/[,\|].*$/, '').trim());
        if (candidate.length >= 2) {
          recipientName = candidate;
          break;
        }
      }
    }
  }

  const accountMatch =
    text.match(/(?:account(?: number| no\.?)?|acct|a\/c)\s*[:\-]?\s*(\d{10})\b/i) ??
    text.match(/\b(\d{10})\b/);
  const accountNumber = normalizeAccountNumber(accountMatch?.[1]);

  const amountMatch =
    text.match(/(?:₦|NGN|N)\s*([\d,]+(?:\.\d{1,2})?)/i) ??
    text.match(/(?:amount|amt)\s*[:\-]?\s*(?:₦|NGN|N)?\s*([\d,]+(?:\.\d{1,2})?)/i);
  const amount = normalizeAmount(amountMatch?.[1] ?? null);

  let bankName: string | null = null;
  const bankLine = text
    .split('\n')
    .find((line) => /^\s*(?:bank|to|from|via)\s*[:\-]/i.test(line));
  if (bankLine) {
    const bankMatch = bankLine.match(
      /(?:bank|to|from|via)\s*[:\-]?\s*([A-Za-z][A-Za-z .&'()-]{1,60})/i,
    );
    if (bankMatch?.[1]) bankName = cleanName(bankMatch[1]);
  }
  if (!bankName) {
    const known = [
      'OPay',
      'Moniepoint',
      'PalmPay',
      'Kuda',
      'GTBank',
      'Access Bank',
      'Zenith Bank',
      'UBA',
      'First Bank',
      'Wema Bank',
      'Sterling Bank',
      'Union Bank',
      'Fidelity Bank',
      'Stanbic IBTC',
      'Providus Bank',
      'Ecobank',
    ].find((bank) => new RegExp(`\\b${bank.replace(/\s+/g, '\\s+')}\\b`, 'i').test(text));
    if (known) bankName = known;
  }

  return {
    recipientName,
    accountNumber,
    bankName,
    amount,
    currency: 'NGN',
  };
}
