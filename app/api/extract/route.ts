import { NextResponse } from 'next/server';
import { extractFromImageFile, extractFromPdfFile, extractFromText } from '@/lib/extract';

export const runtime = 'nodejs';

const MAX_BYTES = 10 * 1024 * 1024;

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get('content-type') ?? '';
    if (contentType.includes('multipart/form-data')) {
      const form = await request.formData();
      const file = form.get('file');
      if (!(file instanceof File)) {
        return NextResponse.json({ error: 'No file uploaded.' }, { status: 400 });
      }
      if (file.size > MAX_BYTES) {
        return NextResponse.json(
          { error: 'That file is too large. Upload up to 10 MB.' },
          { status: 413 },
        );
      }
      if (file.type === 'application/pdf') {
        const buffer = Buffer.from(await file.arrayBuffer());
        const fields = await extractFromPdfFile(new Uint8Array(buffer));
        return NextResponse.json(fields);
      }
      if (!file.type.startsWith('image/')) {
        return NextResponse.json(
          { error: 'We could not read this file. Try a clearer image or a PDF.' },
          { status: 415 },
        );
      }
      const buffer = Buffer.from(await file.arrayBuffer());
      const fileFields = await extractFromImageFile(buffer.toString('base64'), file.type);
      // The buffer goes out of scope here: the screenshot is never written to disk.
      const pasted = form.get('text');
      const text = typeof pasted === 'string' ? pasted.trim().slice(0, 4000) : '';
      if (text) {
        const textFields = await extractFromText(text);
        const merged = {
          ...fileFields,
          accountNumber: textFields.accountNumber ?? fileFields.accountNumber,
          recipientName: textFields.recipientName ?? fileFields.recipientName,
          amount: textFields.amount ?? fileFields.amount,
          bankCode: textFields.bankCode ?? fileFields.bankCode,
          bankName: textFields.bankName ?? fileFields.bankName,
          accountNumberMasked: fileFields.accountNumberMasked && !textFields.accountNumber,
          currency: textFields.currency ?? fileFields.currency,
        };
        return NextResponse.json(merged);
      }
      return NextResponse.json(fileFields);
    }

    const body = (await request.json()) as { text?: string };
    const text = (body.text ?? '').slice(0, 4000);
    if (!text.trim()) {
      return NextResponse.json({ error: 'Paste the payment details or upload a file.' }, { status: 400 });
    }
    const fields = await extractFromText(text);
    return NextResponse.json(fields);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Extraction failed';
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
