import { NextResponse } from 'next/server';
import { createServerSupabase } from '@/lib/supabase';
import { getCurrentUser } from '@/lib/auth';

export const runtime = 'nodejs';

const PAGE_SIZE = 50;

type SaveBody = {
  clientId?: string;
  recipientName?: string;
  accountNumber?: string;
  bankName?: string;
  bankCode?: string | null;
  amount?: string;
  currency?: string;
  verdict?: string;
};

function validate(body: SaveBody): string | null {
  if (!body.clientId || !/^[0-9a-f-]{36}$/i.test(body.clientId)) return 'clientId';
  if (!body.recipientName?.trim() || body.recipientName.length > 120) return 'recipientName';
  if (!/^\d{10}$/.test((body.accountNumber ?? '').replace(/\D/g, ''))) return 'accountNumber';
  if (!body.bankName?.trim()) return 'bankName';
  if (!body.amount || !/^\d+(\.\d{1,2})?$/.test(body.amount)) return 'amount';
  if (!['Clear', 'Review', 'Stop'].includes(body.verdict ?? '')) return 'verdict';
  return null;
}

export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const page = Math.max(Number(new URL(request.url).searchParams.get('page') ?? 0), 0);
  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from('saved_checks')
    .select('*')
    .eq('owner_id', user.id)
    .order('created_at', { ascending: false })
    .range(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE - 1);
  if (error) return NextResponse.json({ error: 'load_failed' }, { status: 500 });
  return NextResponse.json({ checks: data ?? [], hasMore: (data?.length ?? 0) === PAGE_SIZE });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  let body: SaveBody;
  try {
    body = (await request.json()) as SaveBody;
  } catch {
    return NextResponse.json({ error: 'invalid_body' }, { status: 400 });
  }
  const invalid = validate(body);
  if (invalid) return NextResponse.json({ error: `invalid_${invalid}` }, { status: 400 });

  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from('saved_checks')
    .upsert(
      {
        owner_id: user.id,
        client_id: body.clientId,
        recipient_name: body.recipientName!.trim(),
        account_number: (body.accountNumber ?? '').replace(/\D/g, ''),
        bank_name: body.bankName!.trim(),
        bank_code: body.bankCode ?? null,
        amount: body.amount,
        currency: body.currency ?? 'NGN',
        verdict: body.verdict,
      },
      { onConflict: 'owner_id,client_id', ignoreDuplicates: true },
    )
    .select()
    .maybeSingle();
  if (error) return NextResponse.json({ error: 'save_failed' }, { status: 500 });
  return NextResponse.json({ check: data }, { status: data ? 200 : 200 });
}
