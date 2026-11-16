import Link from 'next/link';
import React from 'react';
import Logo from './Logo';

export default function Header() {
  return (
    <header aria-label="Site Header" className="flex h-[var(--top-nav-bar-height)] items-center border-b-2 border-gray-100 px-3 lg:px-12 bg-white shrink-0">
      <div className="flex h-10 w-full items-center justify-between">
        <Logo size="md" />
        <nav aria-label="Site Nav Bar" className="flex items-center gap-1 text-sm font-medium sm:gap-2">
          <Link href="/free-resume-builder" className="rounded-md px-1.5 py-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus-visible:bg-gray-100 lg:px-4">Resume Builder</Link>
          <Link href="/free-ats-scanner" className="rounded-md px-1.5 py-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus-visible:bg-gray-100 lg:px-4">ATS Scanner</Link>
          <Link href="/ats-friendly-resume-templates" className="rounded-md px-1.5 py-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus-visible:bg-gray-100 lg:px-4">Templates</Link>
        </nav>
      </div>
    </header>
  );
}