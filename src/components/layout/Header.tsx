'use client';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const NAV_LINKS = [
  { href: '/free-resume-builder', label: 'Free Resume Builder' },
  { href: '/free-ats-scanner', label: 'ATS Scanner' },
  { href: '/roast-my-resume', label: 'Resume Roast' },
  { href: '/ats-friendly-resume-templates', label: 'Templates' },
  { href: '/about', label: 'About' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close the drawer whenever the route changes.
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Close on Escape and lock body scroll while the drawer is open.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <header
      aria-label="Site Header"
      className="relative z-40 flex h-[var(--top-nav-bar-height)] w-full shrink-0 items-center border-b-2 border-gray-100 bg-white px-3 sm:px-4 lg:px-12"
    >
      <div className="flex h-10 w-full min-w-0 items-center justify-between gap-3">
        <div className="min-w-0 shrink">
          <Logo size="md" />
        </div>

        {/* Desktop navigation */}
        <nav aria-label="Site Nav Bar" className="hidden items-center gap-1 text-sm font-medium md:flex md:gap-2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-2 py-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus-visible:bg-gray-100 focus-visible:outline-none lg:px-4"
            >
              {link.label === 'Free Resume Builder' ? 'Resume Builder' : link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-gray-700 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 md:hidden"
        >
          {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-nav-drawer"
        className={`absolute inset-x-0 top-full origin-top border-b border-gray-200 bg-white shadow-lg transition-all duration-200 ease-out md:hidden ${
          isOpen ? 'visible max-h-96 opacity-100' : 'invisible max-h-0 overflow-hidden opacity-0'
        }`}
      >
        <nav aria-label="Mobile Nav Bar" className="flex flex-col gap-1 px-4 py-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="rounded-lg px-3 py-3 text-base font-semibold text-gray-700 transition-colors hover:bg-gray-50 hover:text-blue-600 focus-visible:bg-gray-50 focus-visible:outline-none"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}