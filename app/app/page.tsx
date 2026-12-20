import { headers } from 'next/headers';
import CheckForm from '@/components/CheckForm';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function CheckPage() {
  const user = await getCurrentUser();
  const requestHeaders = await headers();
  const e2e = process.env.E2E_MODE === '1' && requestHeaders.get('x-e2e') === '1';
  return (
    <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-6 pb-24 pt-16 text-center [@media(max-height:500px)]:pt-8 max-[359px]:px-4 sm:pt-24">
      {user || e2e ? (
        <>
          <h1 className="animate-[headline-in_480ms_cubic-bezier(0.22,1,0.36,1)_both] text-[40px] font-semibold leading-[44px] tracking-tight sm:text-[56px] sm:leading-[60px]">
            Check before you send
          </h1>
          <p className="mt-5 max-w-md text-base leading-6 text-ink/75">
            Paste a payment or upload a bank alert. Cautio checks the details and shows you why.
          </p>
          <CheckForm signedIn />
        </>
      ) : (
        <>
          <h1 className="animate-[headline-in_480ms_cubic-bezier(0.22,1,0.36,1)_both] text-[40px] font-semibold leading-[44px] tracking-tight sm:text-[56px] sm:leading-[60px]">
            Sign in to check a payment
          </h1>
          <p className="mt-5 max-w-md text-base leading-6 text-ink/75">
            The check tool lives in your account. Sign in or create one to use it.
          </p>
          <div className="mt-12 flex w-full max-w-xl flex-wrap items-center justify-center gap-3 border border-ink/20 p-6">
            <a
              href="/sign-up?next=/app"
              className="bg-ink px-6 py-3.5 text-base font-medium text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Create account
            </a>
            <a
              href="/sign-in?next=/app"
              className="border border-ink px-6 py-3.5 text-base font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Sign in
            </a>
          </div>
        </>
      )}
    </main>
  );
}
