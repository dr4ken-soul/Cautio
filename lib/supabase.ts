import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

import { createClient } from '@supabase/supabase-js';

/**
 * Request-scoped Supabase client for the App Router.
 * The anon key is used for user-scoped reads; the service role key
 * (server only) is used solely for account deletion.
 */
export async function createServerSupabase() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Called from a Server Component: middleware refreshes instead.
          }
        },
      },
    },
  );
}

/**
 * Server-only admin client. Used only for account deletion.
 * Never import this from a Client Component.
 */
export function createAdminSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } },
  );
}
