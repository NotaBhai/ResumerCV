import Link from 'next/link';
import React from 'react';

type LogoSize = 'sm' | 'md' | 'lg';

type LogoProps = {
  size?: LogoSize;
  href?: string | null;
  className?: string;
  /** Light variant for dark backgrounds */
  light?: boolean;
};

const sizes: Record<LogoSize, { mark: string; text: string }> = {
  sm: { mark: 'h-7 w-7', text: 'text-lg' },
  md: { mark: 'h-9 w-9', text: 'text-2xl' },
  lg: { mark: 'h-11 w-11', text: 'text-[1.75rem]' },
};

export default function Logo({ size = 'md', href = '/', className = '', light = false }: LogoProps) {
  const s = sizes[size];

  const content = (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className={`relative inline-flex ${s.mark} shrink-0 items-center justify-center drop-shadow-sm`}>
        <svg viewBox="0 0 40 40" role="img" aria-label="Resumer.cv logo" className="h-full w-full">
          <rect width="40" height="40" rx="11" fill="#2563EB" />
          <path d="M0 0h40v18L0 30Z" fill="#3B82F6" opacity="0.85" />
          <rect
            x="1"
            y="1"
            width="38"
            height="38"
            rx="10"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.22"
            strokeWidth="1.5"
          />

          <path
            d="M13.5 9.5h8.9L27.5 14.7v12.6a2.2 2.2 0 0 1-2.2 2.2h-11.8a2.2 2.2 0 0 1-2.2-2.2V11.7a2.2 2.2 0 0 1 2.2-2.2Z"
            fill="#FFFFFF"
          />
          <path d="M22.4 9.5v3.7a1.5 1.5 0 0 0 1.5 1.5h3.6" fill="#BFDBFE" />
          <rect x="14.2" y="18" width="7.2" height="1.7" rx="0.85" fill="#93C5FD" />
          <rect x="14.2" y="21.7" width="9.2" height="1.7" rx="0.85" fill="#93C5FD" />
          <rect x="14.2" y="25.4" width="5.4" height="1.7" rx="0.85" fill="#93C5FD" />

          <circle cx="28" cy="28" r="6.4" fill="#10B981" stroke="#FFFFFF" strokeWidth="2.2" />
          <path
            d="m25.1 28 2 2 3.4-3.6"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      <span className={`${s.text} font-extrabold leading-none tracking-tight ${light ? 'text-white' : 'text-gray-900'}`}>
        Resumer<span className={light ? 'text-blue-300' : 'text-blue-600'}>.cv</span>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      aria-label="Resumer.cv — free ATS resume builder"
      className="inline-flex rounded-lg transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
    >
      {content}
    </Link>
  );
}