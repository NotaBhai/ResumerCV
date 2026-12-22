import Link from 'next/link';
import type { Metadata } from 'next';
import LegalPageShell from '@/components/layout/LegalPageShell';
import { buildSchemaGraph, breadcrumbSchema } from '@/lib/seo-schema';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description:
    'Important disclaimers for Resumer.cv regarding ATS resume scores, career guidance, sample templates, and advertising disclosures.',
  alternates: { canonical: 'https://www.resumer.cv/disclaimer' },
  openGraph: {
    title: 'Disclaimer | Resumer.cv',
    description:
      'Career, ATS scoring, template, and advertising disclosures for Resumer.cv.',
    url: 'https://www.resumer.cv/disclaimer',
    siteName: 'Resumer.cv',
    type: 'website',
  },
};

export default function DisclaimerPage() {
  const jsonLd = buildSchemaGraph([
    {
      '@type': 'WebPage',
      name: 'Disclaimer — Resumer.cv',
      url: 'https://www.resumer.cv/disclaimer',
      description: 'Disclaimer and advertising disclosure for Resumer.cv.',
    },
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Disclaimer', path: '/disclaimer' },
    ]),
  ]);

  return (
    <LegalPageShell
      eyebrow="Disclosures"
      title="Disclaimer"
      description="Important information regarding our automated ATS checks, resume templates, career advice, and advertising support."
      lastUpdated="2026-12-20"
      currentPath="/disclaimer"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section>
        <h2>1. Informational &amp; Educational Purpose Only</h2>
        <p>
          All content, templates, ATS scores, and bullet suggestions on Resumer.cv are provided for general
          informational and educational purposes only. They do not constitute legal, financial, HR, or professional
          career counseling.
        </p>
      </section>

      <section>
        <h2>2. ATS Scores &amp; Hiring Outcomes</h2>
        <p>
          Our{' '}
          <Link href="/free-ats-scanner" className="font-semibold text-blue-600 hover:underline">
            Free ATS Scanner
          </Link>{' '}
          and{' '}
          <Link href="/roast-my-resume" className="font-semibold text-blue-600 hover:underline">
            Resume Roast
          </Link>{' '}
          use deterministic heuristics—such as keyword matching against a job description, action-verb analysis,
          quantified metrics detection, and document length checks—to estimate how cleanly standard Applicant Tracking
          Systems and recruiters read your resume. Because individual companies configure their own ATS software and
          hiring criteria, Resumer.cv cannot guarantee interview callbacks, ATS rankings, or job offers.
        </p>
      </section>

      <section>
        <h2>3. Sample Templates &amp; Placeholder Details</h2>
        <p>
          The sample resumes and role guides available in our{' '}
          <Link href="/ats-friendly-resume-templates" className="font-semibold text-blue-600 hover:underline">
            template library
          </Link>{' '}
          contain fictional names, placeholder contact details, and illustrative metrics for demonstration purposes.
          You must replace all demo text with your own accurate, truthful experience before submitting a resume to any
          employer.
        </p>
      </section>

      <section>
        <h2>4. Advertising Disclosure</h2>
        <p>
          Resumer.cv is free to use without subscriptions or download paywalls. To sustain hosting and development,
          the site may display third-party advertisements (such as Google AdSense). Advertisements are served
          independently of our resume scoring logic and are clearly separated from editorial and tool content.
        </p>
      </section>

      <section>
        <h2>5. Contact</h2>
        <p>
          If you have any questions about this Disclaimer, please contact us at{' '}
          <a href="mailto:hello@resumer.cv" className="font-semibold text-blue-600 hover:underline">
            hello@resumer.cv
          </a>{' '}
          or visit our{' '}
          <Link href="/contact" className="font-semibold text-blue-600 hover:underline">
            Contact Us
          </Link>{' '}
          page.
        </p>
      </section>
    </LegalPageShell>
  );
}
