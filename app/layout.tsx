import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '@/components/Header';
import FooterSlot from '@/components/FooterSlot';

export const metadata: Metadata = {
  title: {
    default: 'Cautio: Check before you send',
    template: '%s | Cautio',
  },
  description:
    'Cautio checks a bank transfer before you send it and returns Clear, Review or Stop with reasons.',
  applicationName: 'Cautio',
  icons: {
    icon: '/icon.png',
    apple: '/apple-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#F5F2EB',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-paper text-ink font-sans antialiased">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-[url('/grain-tile.png')] bg-repeat opacity-[0.06]"
        />
        <Header />
        {children}
        <FooterSlot />
      </body>
    </html>
  );
}
