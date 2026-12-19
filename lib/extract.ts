import { cleanName, normalizeAccountNumber } from './fields';
import { parsePaymentText } from './text-parse';
import { extractFromImage, extractFromPdfText, type VisionFields } from './vision';
import type { ExtractedFields } from './fields';
import { extractText, getDocumentProxy } from 'unpdf';
import { matchBankCode } from './banks';
import banksData from '@/data/banks.json';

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
  return {
    recipientName: cleanName(partial.recipientName) || null,
    accountNumber: normalizeAccountNumber(partial.accountNumber),
    bankCode: matchBankCode(banksData, partial.bankName),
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
