import Link from 'next/link';
import type { Metadata } from 'next';
import LegalPageShell from '@/components/layout/LegalPageShell';
import { buildSchemaGraph, breadcrumbSchema } from '@/lib/seo-schema';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Read the Resumer.cv Privacy Policy. Learn how our client-side resume tools protect your data and how Google AdSense advertising cookies work.',
  alternates: { canonical: 'https://www.resumer.cv/privacy-policy' },
  openGraph: {
    title: 'Privacy Policy | Resumer.cv',
    description:
      'Privacy Policy for Resumer.cv: local browser resume processing, Google AdSense disclosures, GDPR/CCPA rights, and cookie opt-out options.',
    url: 'https://www.resumer.cv/privacy-policy',
    siteName: 'Resumer.cv',
    type: 'website',
  },
};

export default function PrivacyPolicyPage() {
  const jsonLd = buildSchemaGraph([
    {
      '@type': 'WebPage',
      name: 'Privacy Policy — Resumer.cv',
      url: 'https://www.resumer.cv/privacy-policy',
      description: 'Privacy Policy and Google AdSense disclosure for Resumer.cv.',
    },
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ]),
  ]);

  return (
    <LegalPageShell
      eyebrow="Legal & Privacy"
      title="Privacy Policy"
      description="Your resume data belongs to you. This policy explains what happens in your browser, what standard server logs may record, and how advertising partners like Google AdSense use cookies."
      lastUpdated="2026-12-20"
      currentPath="/privacy-policy"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section>
        <h2>1. Overview &amp; Privacy-First Design</h2>
        <p>
          Resumer.cv (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) operates the website{' '}
          <Link href="/" className="font-semibold text-blue-600 hover:underline">
            https://www.resumer.cv
          </Link>
          . We built Resumer.cv so you can create resumes, scan ATS compatibility, and review resume bullets without
          creating an account or uploading your personal work history to our servers.
        </p>
      </section>

      <section>
        <h2>2. Resume Content &amp; Local Browser Storage</h2>
        <p>
          When you use our Free Resume Builder, ATS Resume Scanner, or Resume Roast tool:
        </p>
        <ul className="mt-3">
          <li>
            <strong>No server upload of resumes:</strong> Uploaded PDF or text files are parsed locally inside your
            web browser. Your name, email, phone number, work history, and resume text are not transmitted to or stored
            in a Resumer.cv database.
          </li>
          <li>
            <strong>Browser localStorage:</strong> To prevent accidental data loss if you refresh or close your tab, the
            Resume Builder stores your working draft and your cookie consent choice locally in your browser&apos;s{' '}
            <code>localStorage</code>. You can clear this data at any time using the reset button in the builder or by
            clearing your browser storage.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Information Collected Automatically</h2>
        <p>
          Like most websites, our hosting and content-delivery infrastructure may automatically record standard technical
          request metadata (such as IP address, browser type, device type, referring URL, and timestamps) in transient
          access logs for security, abuse prevention, and site reliability. We do not use these logs to build personal
          profiles of job seekers.
        </p>
      </section>

      <section>
        <h2>4. Google AdSense &amp; Third-Party Advertising Cookies</h2>
        <p>
          To keep all resume tools free with no paywalls, Resumer.cv may display advertisements served by{' '}
          <strong>Google AdSense</strong> and other Google-certified advertising partners.
        </p>
        <ul className="mt-3">
          <li>
            Third-party vendors, including Google, use cookies (such as the DoubleClick/Google advertising cookie) to
            serve ads based on a user&apos;s prior visits to this website or other websites on the Internet.
          </li>
          <li>
            Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your
            visit to Resumer.cv and/or other sites across the web.
          </li>
          <li>
            You may opt out of personalized advertising at any time by visiting{' '}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-600 hover:underline"
            >
              Google Ads Settings
            </a>
            , or you can opt out of third-party vendors&apos; use of cookies for personalized advertising by visiting{' '}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-600 hover:underline"
            >
              www.aboutads.info/choices
            </a>
            .
          </li>
          <li>
            To learn more about how Google uses data from sites that use its services, visit{' '}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-600 hover:underline"
            >
              Google&apos;s Privacy &amp; Terms for Partner Sites
            </a>
            .
          </li>
        </ul>
        <p className="mt-3">
          For more details about the cookies and browser storage used on our site, see our{' '}
          <Link href="/cookie-policy" className="font-semibold text-blue-600 hover:underline">
            Cookie Policy
          </Link>
          .
        </p>
      </section>

      <section>
        <h2>5. Communications You Send Us</h2>
        <p>
          If you email us at{' '}
          <a href="mailto:hello@resumer.cv" className="font-semibold text-blue-600 hover:underline">
            hello@resumer.cv
          </a>{' '}
          or submit an inquiry via our{' '}
          <Link href="/contact" className="font-semibold text-blue-600 hover:underline">
            Contact Us
          </Link>{' '}
          page, we use your email address and message solely to respond to your inquiry and improve the service. We do
          not sell or rent contact email addresses to third parties.
        </p>
      </section>

      <section>
        <h2>6. GDPR / EEA / UK &amp; CCPA Privacy Rights</h2>
        <p>
          Depending on your location—including the European Economic Area (EEA), United Kingdom, Switzerland, or
          California—you may have rights to access, correct, delete, or restrict processing of personal information, or
          to opt out of personalized advertising:
        </p>
        <ul className="mt-3">
          <li>
            <strong>Consent control:</strong> You can accept or decline non-essential advertising cookies using our
            cookie banner or via the &ldquo;Cookie Settings&rdquo; link in the site footer.
          </li>
          <li>
            <strong>No sale of personal resume data:</strong> Resumer.cv does not collect, store, or sell your resume
            content.
          </li>
          <li>
            <strong>Requests:</strong> To ask a privacy question or request deletion of an email thread you sent us,
            write to{' '}
            <a href="mailto:hello@resumer.cv" className="font-semibold text-blue-600 hover:underline">
              hello@resumer.cv
            </a>
            .
          </li>
        </ul>
      </section>

      <section>
        <h2>7. Children&apos;s Privacy</h2>
        <p>
          Resumer.cv is a career and resume preparation website intended for general audiences and job seekers. It is
          not directed at children under the age of 13 (or 16 in the EEA), and we do not knowingly collect personal
          information from children.
        </p>
      </section>

      <section>
        <h2>8. Changes to This Policy &amp; Contact</h2>
        <p>
          We may update this Privacy Policy from time to time to reflect service updates or regulatory requirements.
          Any changes will be posted on this page with an updated effective date. Questions? Contact us at{' '}
          <a href="mailto:hello@resumer.cv" className="font-semibold text-blue-600 hover:underline">
            hello@resumer.cv
          </a>
          .
        </p>
      </section>
    </LegalPageShell>
  );
}
