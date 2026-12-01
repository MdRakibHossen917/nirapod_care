import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Script from 'next/script';
import assets from './_home/image-assets.json';
import './_home/preview.css';
import './_home/section-effects.css';

export const metadata: Metadata = {
  title: 'Nirapod Care',
  icons: {
    icon: assets['brand/favicon'].src,
    apple: assets['brand/apple-touch-icon'].src,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/assets/css/hanken-grotesk.css" />
        <link rel="stylesheet" href="/assets/css/lenis.css" />
      </head>
      <body>
        {children}
        <Script src="/assets/js/lenis.min.js" strategy="beforeInteractive" />
      </body>
    </html>
  );
}
