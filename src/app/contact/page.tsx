import Link from 'next/link';
import type { Metadata } from 'next';
import LegalPageShell from '@/components/layout/LegalPageShell';
import ContactForm from '@/components/features/ContactForm';
import {
  buildSchemaGraph,
  breadcrumbSchema,
  organizationSchema,
} from '@/lib/seo-schema';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact the Resumer.cv team for technical support, bug reports, template suggestions, privacy inquiries, or advertising questions.',
  alternates: { canonical: 'https://www.resumer.cv/contact' },
  openGraph: {
    title: 'Contact Us | Resumer.cv',
    description:
      'Get in touch with Resumer.cv via email or our contact form for support, feedback, or privacy inquiries.',
    url: 'https://www.resumer.cv/contact',
    siteName: 'Resumer.cv',
    type: 'website',
  },
};

export default function ContactPage() {
  const jsonLd = buildSchemaGraph([
    organizationSchema(),
    {
      '@type': 'ContactPage',
      name: 'Contact Resumer.cv',
      url: 'https://www.resumer.cv/contact',
      description:
        'Contact support, privacy, and editorial inquiries for Resumer.cv.',
    },
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact' },
    ]),
  ]);

  return (
    <LegalPageShell
      eyebrow="Support & Inquiries"
      title="Contact Us"
      description="Questions about our resume builder, ATS scanner, privacy practices, or site feedback? We read every message."
      lastUpdated="2026-12-20"
      currentPath="/contact"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section>
        <h2>Send Us a Message</h2>
        <p className="mb-5">
          Use the form below to compose an email directly to our support inbox, or write to us at{' '}
          <a href="mailto:hello@resumer.cv" className="font-semibold text-blue-600 hover:underline">
            hello@resumer.cv
          </a>
          .
        </p>
        <ContactForm />
      </section>

      <section>
        <h2>What We Can Help With</h2>
        <ul>
          <li>
            <strong>Technical issues &amp; PDF parsing:</strong> If a specific PDF layout didn&apos;t extract cleanly,
            tell us what browser and OS you were using (no need to send confidential files).
          </li>
          <li>
            <strong>Template requests:</strong> Looking for a role-specific ATS template that isn&apos;t listed yet?
            Let us know which industry or job title you need.
          </li>
          <li>
            <strong>Privacy &amp; legal inquiries:</strong> Questions regarding our{' '}
            <Link href="/privacy-policy" className="font-semibold text-blue-600 hover:underline">
              Privacy Policy
            </Link>
            ,{' '}
            <Link href="/cookie-policy" className="font-semibold text-blue-600 hover:underline">
              Cookie Policy
            </Link>
            , or{' '}
            <Link href="/terms-of-service" className="font-semibold text-blue-600 hover:underline">
              Terms of Service
            </Link>
            .
          </li>
          <li>
            <strong>Copyright or DMCA notices:</strong> Please include the specific URL and details of the claim so we
            can review it promptly.
          </li>
        </ul>
      </section>
    </LegalPageShell>
  );
}
