import { NextResponse } from 'next/server';
import { checkMonnifyAccount } from '@/lib/monnify';
import { checkDiditAccount } from '@/lib/didit-client';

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
    const provider = (process.env.ACCOUNT_CHECK_PROVIDER ?? 'monnify').toLowerCase();
    const result =
      provider === 'didit'
        ? await checkDiditAccount(name, accountNumber, bankCode)
        : await checkMonnifyAccount(name, accountNumber, bankCode);
    if (result.row === 'Could not run') {
      return NextResponse.json({ ...result });
    }
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ result: 'cannot_verify', row: 'Could not run' }, { status: 502 });
  }
}
