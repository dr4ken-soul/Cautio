import type { User } from '@supabase/supabase-js';
import { createServerSupabase } from './supabase';

export type CurrentUser = { id: string; email: string | null; provider: string | null };

export async function getCurrentUser(): Promise<CurrentUser | null> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return null;
  }
  const supabase = await createServerSupabase();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;
  const user: User = data.user;
  return {
    id: user.id,
    email: user.email ?? null,
    provider: (user.app_metadata?.provider as string | undefined) ?? null,
  };
}

export function safeNext(value: string | null | undefined): string {
  if (value && value.startsWith('/app')) return value;
  return '/app';
}
