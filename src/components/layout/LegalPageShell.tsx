import Link from 'next/link';
import React from 'react';

interface LegalPageShellProps {
  eyebrow: string;
  title: string;
  description: string;
  lastUpdated?: string;
  currentPath: string;
  children: React.ReactNode;
}

const LEGAL_LINKS = [
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact Us' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms-of-service', label: 'Terms of Service' },
  { href: '/cookie-policy', label: 'Cookie Policy' },
  { href: '/disclaimer', label: 'Disclaimer' },
];

export default function LegalPageShell({
  eyebrow,
  title,
  description,
  lastUpdated,
  currentPath,
  children,
}: LegalPageShellProps) {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-gray-500 sm:text-sm">
        <Link href="/" className="transition-colors hover:text-blue-600">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-gray-900">{title}</span>
      </nav>

      {/* Header */}
      <header className="mb-8 border-b border-gray-200 pb-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-600">{eyebrow}</p>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">{title}</h1>
        <p className="mt-3 text-base leading-relaxed text-gray-600 sm:text-lg">{description}</p>
        {lastUpdated && (
          <p className="mt-4 text-xs font-medium text-gray-500">
            Last updated: <time dateTime={lastUpdated}>{lastUpdated}</time>
          </p>
        )}
      </header>

      {/* Main Content */}
      <article className="space-y-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-gray-900 [&_h3]:mb-2 [&_h3]:mt-4 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-gray-900 [&_li]:leading-relaxed [&_p]:leading-relaxed [&_p]:text-gray-700 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:text-gray-700">
        {children}
      </article>

      {/* Related policy & info navigation */}
      <nav aria-label="Trust and legal pages" className="mt-10 rounded-xl border border-gray-200 bg-slate-50 p-5">
        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-600">
          Transparency &amp; Legal Information
        </p>
        <div className="flex flex-wrap gap-2">
          {LEGAL_LINKS.map((item) => {
            const active = item.href === currentPath;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'bg-blue-600 text-white'
                    : 'border border-gray-200 bg-white text-gray-700 hover:border-blue-400 hover:text-blue-600'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
