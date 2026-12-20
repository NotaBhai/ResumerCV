'use client';

import React, { useEffect, useRef } from 'react';

interface AdSlotProps {
  width?: string;
  height?: string;
  className?: string;
  slot?: string;
  format?: 'auto' | 'rectangle' | 'horizontal' | 'vertical';
}

const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim() || '';
const DEFAULT_AD_SLOT = process.env.NEXT_PUBLIC_ADSENSE_SLOT_DEFAULT?.trim() || '';
const HAS_VALID_CLIENT = /^ca-pub-\d{10,}$/.test(ADSENSE_CLIENT_ID);

/**
 * Renders a Google AdSense unit when NEXT_PUBLIC_ADSENSE_CLIENT_ID and an
 * ad slot ID are configured. Returns null otherwise so unconfigured sites
 * never show empty ad-unit placeholders during AdSense review.
 */
export default function AdSlot({
  width = '100%',
  height = '250px',
  className = '',
  slot,
  format = 'auto',
}: AdSlotProps) {
  const pushedRef = useRef(false);
  const resolvedSlot = (slot || DEFAULT_AD_SLOT).trim();

  useEffect(() => {
    if (!HAS_VALID_CLIENT || !resolvedSlot || pushedRef.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch {
      // Ignore duplicate push or blocked-script errors in client browsers.
    }
  }, [resolvedSlot]);

  if (!HAS_VALID_CLIENT || !resolvedSlot) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      data-print-hide="true"
      className={`overflow-hidden rounded-lg border border-slate-200 bg-slate-50/60 p-2 ${className}`}
      style={{ width, minHeight: height }}
    >
      <p className="mb-1 text-center text-[10px] font-medium uppercase tracking-wider text-slate-400">
        Advertisement
      </p>
      <ins
        className="adsbygoogle block w-full"
        style={{ display: 'block', minHeight: height }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={resolvedSlot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
