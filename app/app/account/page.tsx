import { getCurrentUser } from '@/lib/auth';
import DeleteAccount from '@/components/DeleteAccount';

export const dynamic = 'force-dynamic';

export default async function AccountPage() {
  const user = await getCurrentUser();
  return (
    <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-6 pb-24 pt-16 sm:pt-24">
      <h1 className="text-[40px] font-semibold leading-[44px] tracking-tight sm:text-[56px] sm:leading-[60px]">
        Account
      </h1>
      <DeleteAccount email={user?.email ?? null} />
    </main>
  );
}
