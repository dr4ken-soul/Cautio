import CheckForm from '@/components/CheckForm';
import { getCurrentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function CheckPage() {
  const user = await getCurrentUser();
  return (
    <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-6 pb-24 pt-16 text-center [@media(max-height:500px)]:pt-8 max-[359px]:px-4 sm:pt-24">
      <h1 className="animate-[headline-in_480ms_cubic-bezier(0.22,1,0.36,1)_both] text-[40px] font-semibold leading-[44px] tracking-tight sm:text-[56px] sm:leading-[60px]">
        Check before you send
      </h1>
      <p className="mt-5 max-w-md text-base leading-6 text-ink/75">
        Paste a payment or upload a bank alert. Cautio checks the details and shows you why.
      </p>
      <CheckForm signedIn={Boolean(user)} />
    </main>
  );
}
