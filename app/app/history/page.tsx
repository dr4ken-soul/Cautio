import HistoryClient from '@/components/HistoryClient';

export const dynamic = 'force-dynamic';

export default function HistoryPage() {
  return (
    <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 pb-24 pt-16 sm:pt-24">
      <h1 className="text-[40px] font-semibold leading-[44px] tracking-tight sm:text-[56px] sm:leading-[60px]">
        Saved checks
      </h1>
      <HistoryClient />
    </main>
  );
}
