import { NextResponse } from 'next/server';
import { checkMonnifyAccount } from '@/lib/monnify';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      recipientName?: string;
      accountNumber?: string;
      bankCode?: string;
    };
    const name = (body.recipientName ?? '').trim();
    const accountNumber = (body.accountNumber ?? '').replace(/\D/g, '');
    const bankCode = (body.bankCode ?? '').trim();
    if (!name || accountNumber.length !== 10 || !bankCode) {
      return NextResponse.json(
        { result: 'cannot_verify', row: 'Could not run' },
        { status: 400 },
      );
    }
    const result = await checkMonnifyAccount(name, accountNumber, bankCode);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ result: 'cannot_verify', row: 'Could not run' }, { status: 502 });
  }
}
