import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Script from 'next/script';
import { Public_Sans } from 'next/font/google';
import './globals.css';
import './_home/preview.css';
import './_home/section-effects.css';
import './_home/hero-redesign.css';

const publicSans = Public_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-public-sans',
});

export const metadata: Metadata = {
  title: 'Nirapod Care',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={publicSans.variable}>
      <head>
        <link rel="stylesheet" href="/assets/css/lenis.css" />
      </head>
      <body className={publicSans.className}>
        {children}
        <Script src="/assets/js/lenis.min.js" strategy="beforeInteractive" />
      </body>
    </html>
  );
}
