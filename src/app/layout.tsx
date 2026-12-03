import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import React from 'react';

export const metadata: Metadata = {
  metadataBase: new URL('https://resumer.cv'),
  title: {
    default: 'Resumer.cv | Free ATS Resume Builder & ATS Scanner',
    template: '%s | Resumer.cv',
  },
  description:
    'Build a resume online free with our ATS-friendly resume builder and check your ATS score instantly. No watermark, no sign-up, instant PDF download.',
  applicationName: 'Resumer.cv',
  authors: [{ name: 'Resumer.cv' }],
  creator: 'Resumer.cv',
  publisher: 'Resumer.cv',
  alternates: { canonical: 'https://resumer.cv' },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'Resumer.cv',
    locale: 'en_US',
    url: 'https://resumer.cv',
    title: 'Resumer.cv | Free ATS Resume Builder & ATS Scanner',
    description:
      'Build a resume online free with our ATS-friendly resume builder and check your ATS score instantly. No watermark, no sign-up.',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@resumercv',
    title: 'Resumer.cv | Free ATS Resume Builder & ATS Scanner',
    description:
      'Build a resume online free with our ATS-friendly resume builder and check your ATS score instantly.',
  },
  verification: {
    yandex: '6b742bb33e88ba0b',
  },
  category: 'business',
};

export const viewport: Viewport = {
  themeColor: '#2563eb',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-slate-900 min-h-screen flex flex-col overflow-x-hidden">
        <Header />
        <main className="flex-grow w-full max-w-full overflow-x-hidden">{children}</main>
        <Footer />
      </body>
    </html>
  );
}