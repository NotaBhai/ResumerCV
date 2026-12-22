import Link from 'next/link';
import type { Metadata } from 'next';
import LegalPageShell from '@/components/layout/LegalPageShell';
import { buildSchemaGraph, breadcrumbSchema } from '@/lib/seo-schema';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description:
    'Understand how Resumer.cv uses browser localStorage for your resume drafts and how advertising cookies from Google AdSense operate.',
  alternates: { canonical: 'https://www.resumer.cv/cookie-policy' },
  openGraph: {
    title: 'Cookie Policy | Resumer.cv',
    description:
      'Details on essential browser storage and Google AdSense advertising cookies on Resumer.cv.',
    url: 'https://www.resumer.cv/cookie-policy',
    siteName: 'Resumer.cv',
    type: 'website',
  },
};

export default function CookiePolicyPage() {
  const jsonLd = buildSchemaGraph([
    {
      '@type': 'WebPage',
      name: 'Cookie Policy — Resumer.cv',
      url: 'https://www.resumer.cv/cookie-policy',
      description: 'Cookie and browser storage policy for Resumer.cv.',
    },
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Cookie Policy', path: '/cookie-policy' },
    ]),
  ]);

  return (
    <LegalPageShell
      eyebrow="Cookies & Storage"
      title="Cookie Policy"
      description="This Cookie Policy explains what cookies and browser storage technologies Resumer.cv uses, why we use them, and how you can control them."
      lastUpdated="2026-12-20"
      currentPath="/cookie-policy"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section>
        <h2>1. What Are Cookies &amp; Browser Storage?</h2>
        <p>
          Cookies are small text files placed on your device by websites you visit. Similarly, modern browsers provide{' '}
          <code>localStorage</code>, which lets a web application save your preferences or drafts locally on your own
          device without sending them to a server.
        </p>
      </section>

      <section>
        <h2>2. Categories We Use</h2>

        <h3>Strictly Necessary Storage (Always Active)</h3>
        <p>
          Used purely so the core resume tools work as expected in your browser:
        </p>
        <ul className="mt-2">
          <li>
            <strong>Resume builder draft:</strong> Saves the resume fields you type locally in{' '}
            <code>localStorage</code> so you don&apos;t lose work on page refresh.
          </li>
          <li>
            <strong>Cookie consent preference:</strong> Remembers whether you accepted or declined optional
            advertising cookies so we don&apos;t repeatedly show the consent banner.
          </li>
        </ul>

        <h3>Advertising Cookies (Google AdSense)</h3>
        <p>
          When enabled and consented to, Google AdSense and its third-party ad partners may place or read cookies to
          deliver relevant ads, cap ad frequency, measure ad performance, and prevent invalid click activity. If you
          choose &ldquo;Essential Only,&rdquo; we signal non-personalized/restricted consent where supported.
        </p>
      </section>

      <section>
        <h2>3. Managing Your Cookie Preferences</h2>
        <p>You have full control over cookies and browser storage:</p>
        <ul className="mt-3">
          <li>
            <strong>Site consent controls:</strong> Click &ldquo;Cookie Settings&rdquo; in the footer at any time to
            reopen the consent dialog and change your choice.
          </li>
          <li>
            <strong>Google Ads Settings:</strong> Manage or opt out of personalized Google ads at{' '}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-600 hover:underline"
            >
              adssettings.google.com
            </a>
            .
          </li>
          <li>
            <strong>Industry opt-out:</strong> Visit{' '}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-600 hover:underline"
            >
              aboutads.info/choices
            </a>{' '}
            or{' '}
            <a
              href="https://www.youronlinechoices.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-600 hover:underline"
            >
              youronlinechoices.com
            </a>{' '}
            (EEA/UK).
          </li>
          <li>
            <strong>Browser controls:</strong> You can block or delete cookies and site data in Chrome, Firefox, Safari,
            or Edge settings. Note that clearing site data will also clear any unsaved resume draft stored in{' '}
            <code>localStorage</code>.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. More Information</h2>
        <p>
          Read our full{' '}
          <Link href="/privacy-policy" className="font-semibold text-blue-600 hover:underline">
            Privacy Policy
          </Link>{' '}
          or reach out via{' '}
          <Link href="/contact" className="font-semibold text-blue-600 hover:underline">
            Contact Us
          </Link>{' '}
          if you have questions.
        </p>
      </section>
    </LegalPageShell>
  );
}
