'use client';

import Link from 'next/link';
import React, { useEffect, useState } from 'react';

const CONSENT_STORAGE_KEY = 'resumer_cookie_consent';

type ConsentStatus = 'accepted' | 'essential';

interface StoredConsent {
  status: ConsentStatus;
  updatedAt: string;
}

function applyConsentSignals(status: ConsentStatus) {
  const granted = status === 'accepted';
  if (typeof window === 'undefined') return;

  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      ad_storage: granted ? 'granted' : 'denied',
      ad_user_data: granted ? 'granted' : 'denied',
      ad_personalization: granted ? 'granted' : 'denied',
      analytics_storage: granted ? 'granted' : 'denied',
    });
  }

  if (window.adsbygoogle) {
    window.adsbygoogle.requestNonPersonalizedAds = granted ? 0 : 1;
  }
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!raw) {
        setVisible(true);
      } else {
        const parsed = JSON.parse(raw) as StoredConsent;
        if (parsed?.status === 'accepted' || parsed?.status === 'essential') {
          applyConsentSignals(parsed.status);
        } else {
          setVisible(true);
        }
      }
    } catch {
      setVisible(true);
    }

    const handleOpenSettings = () => setVisible(true);
    window.addEventListener('resumer:open-cookie-settings', handleOpenSettings);
    return () => window.removeEventListener('resumer:open-cookie-settings', handleOpenSettings);
  }, []);

  const saveChoice = (status: ConsentStatus) => {
    try {
      const payload: StoredConsent = {
        status,
        updatedAt: new Date().toISOString(),
      };
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota or private-browsing errors.
    }
    applyConsentSignals(status);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie and privacy preferences"
      data-print-hide="true"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white/95 shadow-2xl backdrop-blur-sm"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-4 px-4 py-4 sm:flex-row sm:items-center lg:px-12">
        <div className="max-w-3xl text-xs leading-relaxed text-gray-600 sm:text-sm">
          <p>
            <strong className="text-gray-900">Your privacy matters:</strong> Your resume drafts stay in your browser
            and are never uploaded to our servers. We use essential storage for your draft and may use cookies for
            Google AdSense ads. Read our{' '}
            <Link href="/privacy-policy" className="font-semibold text-blue-600 underline hover:text-blue-700">
              Privacy Policy
            </Link>{' '}
            and{' '}
            <Link href="/cookie-policy" className="font-semibold text-blue-600 underline hover:text-blue-700">
              Cookie Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => saveChoice('essential')}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-xs font-semibold text-gray-700 transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:text-sm"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => saveChoice('accepted')}
            className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:text-sm"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
