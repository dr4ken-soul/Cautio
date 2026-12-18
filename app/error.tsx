'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-6 pb-24 pt-16 text-center sm:pt-24">
      <h1 className="text-[40px] font-semibold leading-[44px] tracking-tight sm:text-[56px] sm:leading-[60px]">
        Something went wrong
      </h1>
      <p className="mt-5 max-w-md text-base leading-6 text-ink/75">
        Something went wrong. Your details are kept, so try again.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 bg-ink px-6 py-3.5 text-base font-medium text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        Try again
      </button>
    </main>
  );
}
