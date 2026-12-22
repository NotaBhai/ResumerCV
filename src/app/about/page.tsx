import Link from 'next/link';
import type { Metadata } from 'next';
import LegalPageShell from '@/components/layout/LegalPageShell';
import {
  buildSchemaGraph,
  breadcrumbSchema,
  organizationSchema,
} from '@/lib/seo-schema';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Resumer.cv — our mission to keep ATS-friendly resume building, PDF parsing, and resume scanning 100% free, privacy-first, and accessible in your browser.',
  alternates: { canonical: 'https://www.resumer.cv/about' },
  openGraph: {
    title: 'About Resumer.cv | Free & Privacy-First Resume Tools',
    description:
      'Learn how Resumer.cv builds free, browser-based ATS resume tools with zero paywalls and zero server-side resume storage.',
    url: 'https://www.resumer.cv/about',
    siteName: 'Resumer.cv',
    type: 'website',
  },
};

export default function AboutPage() {
  const jsonLd = buildSchemaGraph([
    organizationSchema(),
    {
      '@type': 'AboutPage',
      name: 'About Resumer.cv',
      url: 'https://www.resumer.cv/about',
      description:
        'Mission, privacy-first browser architecture, ATS methodology, and editorial standards of Resumer.cv.',
    },
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ]),
  ]);

  return (
    <LegalPageShell
      eyebrow="About Resumer.cv"
      title="About Us"
      description="We build fast, transparent, and genuinely free career tools that respect your privacy and never lock your resume behind a surprise paywall."
      lastUpdated="2026-12-20"
      currentPath="/about"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section>
        <h2>Why We Built Resumer.cv</h2>
        <p>
          Most job seekers have experienced the same frustrating pattern: you spend an hour formatting a resume on a
          &ldquo;free&rdquo; builder, click download, and get hit with a subscription prompt or a watermarked PDF.
          Resumer.cv was created to fix that. Every core tool on our site—including our{' '}
          <Link href="/free-resume-builder" className="font-semibold text-blue-600 hover:underline">
            Free Resume Builder
          </Link>
          ,{' '}
          <Link href="/free-ats-scanner" className="font-semibold text-blue-600 hover:underline">
            ATS Resume Checker
          </Link>
          ,{' '}
          <Link href="/roast-my-resume" className="font-semibold text-blue-600 hover:underline">
            Resume Roast
          </Link>
          , and{' '}
          <Link href="/ats-friendly-resume-templates" className="font-semibold text-blue-600 hover:underline">
            ATS-Friendly Resume Templates
          </Link>
          —is available immediately with no account, no credit card, and no watermarks.
        </p>
      </section>

      <section>
        <h2>Privacy-First, Client-Side Architecture</h2>
        <p>
          Your resume contains sensitive personal details: your name, phone number, email address, work history, and
          location. Instead of uploading your PDF to external servers or storing profiles in a database, Resumer.cv
          runs parsing, ATS keyword scoring, bullet analysis, and PDF export locally inside your own web browser.
        </p>
        <ul className="mt-3">
          <li>
            <strong>Local PDF extraction:</strong> Uploaded PDFs are read client-side in browser memory and are not
            transmitted to a Resumer.cv backend database.
          </li>
          <li>
            <strong>Browser-only draft saving:</strong> Your resume edits are saved in your browser&apos;s{' '}
            <code>localStorage</code> so you keep your progress across page reloads without creating an account.
          </li>
          <li>
            <strong>Full control:</strong> You can clear your saved draft or switch templates with one click at any
            time.
          </li>
        </ul>
      </section>

      <section>
        <h2>Our ATS &amp; Editorial Standards</h2>
        <p>
          Our templates and scoring rules are designed around how real Applicant Tracking Systems (such as Greenhouse,
          Lever, Workday, iCIMS, and Taleo) parse documents and how recruiters skim resumes in the first few seconds:
        </p>
        <ul className="mt-3">
          <li>
            <strong>Clean single-column structure:</strong> Avoids decorative tables, multi-column text boxes, and
            graphics that scramble automated text extraction.
          </li>
          <li>
            <strong>Standard section headings:</strong> Uses clear labels like Summary, Work Experience, Education,
            and Skills so parsers categorize your background accurately.
          </li>
          <li>
            <strong>Actionable, measurable impact:</strong> Encourages strong action verbs, quantified achievements,
            and role-relevant keywords tailored to the job description.
          </li>
        </ul>
      </section>

      <section>
        <h2>How Resumer.cv Stays Free</h2>
        <p>
          We do not sell user resumes, charge download fees, or lock templates behind paywalls. To cover hosting,
          domain, and ongoing development costs, Resumer.cv may display clearly labeled advertisements through
          Google AdSense. Advertising never alters your ATS score or blocks your PDF download. For full details on
          advertising and privacy, please read our{' '}
          <Link href="/privacy-policy" className="font-semibold text-blue-600 hover:underline">
            Privacy Policy
          </Link>{' '}
          and{' '}
          <Link href="/disclaimer" className="font-semibold text-blue-600 hover:underline">
            Disclaimer
          </Link>
          .
        </p>
      </section>

      <section>
        <h2>Get in Touch</h2>
        <p>
          Have feedback on a template, spotted a parsing edge case, or need help with the site? Reach out anytime via
          our{' '}
          <Link href="/contact" className="font-semibold text-blue-600 hover:underline">
            Contact Us
          </Link>{' '}
          page or email{' '}
          <a href="mailto:hello@resumer.cv" className="font-semibold text-blue-600 hover:underline">
            hello@resumer.cv
          </a>
          .
        </p>
      </section>
    </LegalPageShell>
  );
}
