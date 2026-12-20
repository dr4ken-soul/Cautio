import { NextResponse } from 'next/server';
import { createServerSupabase } from '@/lib/supabase';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const next = url.searchParams.get('next') ?? '/app';
  const type = url.searchParams.get('type');
  if (!code) {
    return NextResponse.redirect(new URL('/sign-in?error=expired_link', request.url));
  }
  const supabase = await createServerSupabase();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    return NextResponse.redirect(new URL('/sign-in?error=expired_link', request.url));
  }
  if (type === 'recovery') {
    return NextResponse.redirect(new URL('/reset-password', request.url));
  }
  const target = next.startsWith('/app') ? next : '/app';
  return NextResponse.redirect(new URL(target, request.url));
}
