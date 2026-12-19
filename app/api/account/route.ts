import { NextResponse } from 'next/server';
import { createAdminSupabase } from '@/lib/supabase';
import { getCurrentUser } from '@/lib/auth';

export const runtime = 'nodejs';

export async function DELETE() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const admin = createAdminSupabase();
  const { error: checksError } = await admin
    .from('saved_checks')
    .delete()
    .eq('owner_id', user.id);
  if (checksError) return NextResponse.json({ error: 'delete_failed' }, { status: 500 });
  const { error: userError } = await admin.auth.admin.deleteUser(user.id);
  if (userError) return NextResponse.json({ error: 'delete_failed' }, { status: 500 });
  return NextResponse.json({ ok: true });
}
