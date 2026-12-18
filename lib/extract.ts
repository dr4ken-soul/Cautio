import { cleanName, normalizeAccountNumber } from './fields';
import { parsePaymentText } from './text-parse';
import { extractFromImage, extractFromPdfText, type VisionFields } from './vision';
import type { ExtractedFields } from './fields';
import { extractText, getDocumentProxy } from 'unpdf';

type Bank = { code: string; name: string };

let banksCache: Bank[] | null = null;

async function loadBanks(): Promise<Bank[]> {
  if (!banksCache) {
    const data = await import('@/data/banks.json');
    banksCache = data.default as Bank[];
  }
  return banksCache;
}

export function matchBankCode(banks: Bank[], bankName: string | null | undefined): string | null {
  if (!bankName) return null;
  const query = bankName.toUpperCase().replace(/\s+/g, ' ').trim();
  const exact = banks.find((bank) => bank.name.toUpperCase() === query);
  if (exact) return exact.code;
  const contained = banks.find(
    (bank) =>
      bank.name.toUpperCase().includes(query) || query.includes(bank.name.toUpperCase()),
  );
  return contained?.code ?? null;
}

async function toExtracted(
  partial: {
    recipientName: string | null;
    accountNumber: string | null;
    bankName: string | null;
    amount: string | null;
    currency: string | null;
    accountNumberMasked?: boolean;
  },
  source: 'text' | 'image',
): Promise<ExtractedFields> {
  const banks = await loadBanks();
  return {
    recipientName: cleanName(partial.recipientName) || null,
    accountNumber: normalizeAccountNumber(partial.accountNumber),
    bankCode: matchBankCode(banks, partial.bankName),
    bankName: partial.bankName,
    amount: partial.amount,
    currency: (partial.currency ?? 'NGN').toUpperCase(),
    accountNumberMasked: partial.accountNumberMasked ?? false,
    source,
  };
}

export async function extractFromText(text: string): Promise<ExtractedFields> {
  return toExtracted(parsePaymentText(text), 'text');
}

export async function extractFromImageFile(
  imageBase64: string,
  mimeType: string,
  fetchImpl: typeof fetch = fetch,
): Promise<ExtractedFields> {
  const fields: VisionFields = await extractFromImage(imageBase64, mimeType, fetchImpl);
  return toExtracted(
    {
      recipientName: fields.counterpartyName,
      accountNumber: fields.accountNumber,
      bankName: fields.bankName,
      amount: fields.amount,
      currency: fields.currency,
      accountNumberMasked: fields.accountNumberMasked,
    },
    'image',
  );
}

export async function extractFromPdfFile(
  pdfBytes: Uint8Array,
  fetchImpl: typeof fetch = fetch,
): Promise<ExtractedFields> {
  const document = await getDocumentProxy(pdfBytes);
  const { text } = await extractText(document, { mergePages: true });
  const plain = Array.isArray(text) ? text.join('\n') : text;
  if (!plain.trim()) throw new Error('The PDF has no readable text');
  const fields = await extractFromPdfText(plain, fetchImpl);
  return toExtracted(
    {
      recipientName: fields.counterpartyName,
      accountNumber: fields.accountNumber,
      bankName: fields.bankName,
      amount: fields.amount,
      currency: fields.currency,
      accountNumberMasked: fields.accountNumberMasked,
    },
    'image',
  );
}
