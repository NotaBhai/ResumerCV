'use client';

import React from 'react';

export default function CookieSettingsButton({ className = '' }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('resumer:open-cookie-settings'));
        }
      }}
      className={className}
    >
      Cookie Settings
    </button>
  );
}
