'use client';

import { usePathname } from 'next/navigation';
import Footer from './Footer';

export default function FooterSlot() {
  const pathname = usePathname();
  const inApp = pathname === '/app' || pathname.startsWith('/app/');
  if (inApp) return null;
  return <Footer />;
}
