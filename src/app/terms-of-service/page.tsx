import Link from 'next/link';
import type { Metadata } from 'next';
import LegalPageShell from '@/components/layout/LegalPageShell';
import { buildSchemaGraph, breadcrumbSchema } from '@/lib/seo-schema';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Read the Terms of Service for using Resumer.cv, our free ATS resume builder, ATS resume scanner, resume roast tool, and resume templates.',
  alternates: { canonical: 'https://www.resumer.cv/terms-of-service' },
  openGraph: {
    title: 'Terms of Service | Resumer.cv',
    description:
      'Terms and conditions governing the free use of Resumer.cv tools and templates.',
    url: 'https://www.resumer.cv/terms-of-service',
    siteName: 'Resumer.cv',
    type: 'website',
  },
};

export default function TermsOfServicePage() {
  const jsonLd = buildSchemaGraph([
    {
      '@type': 'WebPage',
      name: 'Terms of Service — Resumer.cv',
      url: 'https://www.resumer.cv/terms-of-service',
      description: 'Terms of Service for Resumer.cv.',
    },
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Terms of Service', path: '/terms-of-service' },
    ]),
  ]);

  return (
    <LegalPageShell
      eyebrow="Legal Terms"
      title="Terms of Service"
      description="Please read these Terms of Service carefully before using Resumer.cv. By accessing or using our website, you agree to be bound by these terms."
      lastUpdated="2026-12-20"
      currentPath="/terms-of-service"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section>
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing{' '}
          <Link href="/" className="font-semibold text-blue-600 hover:underline">
            Resumer.cv
          </Link>
          , you agree to these Terms of Service and our{' '}
          <Link href="/privacy-policy" className="font-semibold text-blue-600 hover:underline">
            Privacy Policy
          </Link>
          . If you do not agree, please discontinue use of the website.
        </p>
      </section>

      <section>
        <h2>2. Description of Service</h2>
        <p>
          Resumer.cv provides free, browser-based resume creation, PDF parsing, ATS keyword scanning, resume
          feedback, and educational resume templates. We reserve the right to update, modify, or discontinue any
          feature at any time without prior notice.
        </p>
      </section>

      <section>
        <h2>3. User Content &amp; Responsibility</h2>
        <p>
          You retain full ownership of all resume content, personal information, and documents you create or paste
          into Resumer.cv. Because processing occurs locally in your browser, you are solely responsible for:
        </p>
        <ul className="mt-3">
          <li>Verifying the accuracy, truthfulness, and completeness of your resume before sending it to employers.</li>
          <li>Backing up or exporting your PDF files, as local browser storage can be cleared by your browser or device.</li>
          <li>Ensuring that any material you enter does not infringe third-party rights or violate applicable laws.</li>
        </ul>
      </section>

      <section>
        <h2>4. Acceptable Use</h2>
        <p>You agree not to misuse the website, including by:</p>
        <ul className="mt-3">
          <li>Attempting to disrupt, overload, scrape at abusive rates, or bypass security controls on our infrastructure.</li>
          <li>Reverse-engineering or redistributing the website&apos;s brand identity, layout code, or guide copy as a competing product without permission.</li>
          <li>Using automated bots to generate fraudulent ad impressions or clicks.</li>
        </ul>
      </section>

      <section>
        <h2>5. Intellectual Property</h2>
        <p>
          The Resumer.cv name, logo, website interface, custom templates, and editorial guides are the property of
          Resumer.cv and protected by applicable intellectual property laws. You are granted a free, non-exclusive
          license to use our resume templates to build and download your own personal or client resumes.
        </p>
      </section>

      <section>
        <h2>6. No Employment or ATS Guarantee</h2>
        <p>
          Our ATS scores, keyword suggestions, and Resume Roast feedback are informational tools designed to help
          improve readability and relevance. Every employer configures its Applicant Tracking System differently, and
          we do not guarantee job interviews, ATS pass rates, or employment outcomes. Please see our{' '}
          <Link href="/disclaimer" className="font-semibold text-blue-600 hover:underline">
            Disclaimer
          </Link>{' '}
          for details.
        </p>
      </section>

      <section>
        <h2>7. Third-Party Links &amp; Advertisements</h2>
        <p>
          Resumer.cv may display third-party advertisements (such as Google AdSense) or link to external resources. We
          do not control or endorse third-party websites, products, or services, and your interactions with them are
          governed by their own terms and privacy policies.
        </p>
      </section>

      <section>
        <h2>8. Disclaimer of Warranties &amp; Limitation of Liability</h2>
        <p>
          Resumer.cv is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of
          any kind, express or implied. To the fullest extent permitted by law, Resumer.cv and its operators shall not
          be liable for any indirect, incidental, special, consequential, or punitive damages—including loss of data or
          lost job opportunities—arising from your use of the website.
        </p>
      </section>

      <section>
        <h2>9. Changes &amp; Contact</h2>
        <p>
          We may revise these Terms of Service periodically. Continued use of Resumer.cv after updates constitutes
          acceptance of the revised terms. If you have questions, contact{' '}
          <a href="mailto:hello@resumer.cv" className="font-semibold text-blue-600 hover:underline">
            hello@resumer.cv
          </a>
          .
        </p>
      </section>
    </LegalPageShell>
  );
}
