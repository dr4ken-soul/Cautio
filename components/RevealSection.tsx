'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export default function RevealSection({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.dataset.revealed = 'true';
            observer.disconnect();
          }
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      data-revealed="false"
      className="mx-auto w-full max-w-2xl px-6 py-12 text-center [&_li]:opacity-0 [&>h2]:opacity-0 [&>p]:opacity-0 data-[revealed=true]:[&_li]:animate-[ledger-in_320ms_cubic-bezier(0.22,1,0.36,1)_both] data-[revealed=true]:[&>h2]:animate-[ledger-in_320ms_cubic-bezier(0.22,1,0.36,1)_both] data-[revealed=true]:[&>p]:animate-[ledger-in_320ms_cubic-bezier(0.22,1,0.36,1)_both] data-[revealed=true]:[&_li]:opacity-100 data-[revealed=true]:[&>h2]:opacity-100 data-[revealed=true]:[&>p]:opacity-100 [&_li:nth-child(2)]:[animation-delay:140ms] [&_li:nth-child(3)]:[animation-delay:280ms] [&_li:nth-child(4)]:[animation-delay:420ms]"
    >
      {children}
    </section>
  );
}
