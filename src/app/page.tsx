import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  buildSchemaGraph,
  webApplicationSchema,
  faqPageSchema,
  breadcrumbSchema,
} from '@/lib/seo-schema';

export const metadata: Metadata = {
  title: 'Resumer.cv | Free ATS Resume Builder & ATS Scanner',
  description:
    'Build a resume online free with our ATS-friendly resume builder and check your ATS score instantly. No watermark, no sign-up, instant PDF download.',
  alternates: { canonical: 'https://www.resumer.cv' },
  openGraph: {
    title: 'Resumer.cv | Free ATS Resume Builder & ATS Scanner',
    description:
      'Build a resume online free with our ATS-friendly resume builder and check your ATS score instantly. No watermark, no sign-up.',
    url: 'https://www.resumer.cv',
    siteName: 'Resumer.cv',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Resumer.cv | Free ATS Resume Builder & ATS Scanner',
    description:
      'Build a resume online free with our ATS-friendly resume builder and check your ATS score instantly.',
  },
};

const HOME_FAQS = [
  {
    question: 'Is this resume builder really free?',
    answer:
      'Yes, it is completely free. All features, templates, and ATS optimization tools are available without any hidden fees or subscriptions. You can download your PDF without entering a credit card or creating an account.',
  },
  {
    question: 'What makes a resume ATS friendly?',
    answer:
      'An ATS (Applicant Tracking System) friendly resume avoids complex graphics, tables, and multi-column layouts. It uses standard headings like Work Experience and Education, plus standard fonts, so parsing software can read your skills and history.',
  },
  {
    question: 'Can I save my progress?',
    answer:
      'Yes. The builder automatically saves your progress locally in your browser. If you accidentally close the tab, your data will still be there when you return, as long as you have not cleared your browser cache.',
  },
  {
    question: 'How do I check my resume ATS score?',
    answer:
      'Upload your resume as a PDF to our free ATS scanner, or paste the text if you prefer. The PDF text is extracted locally in your browser, then scored for keyword match, action verbs, metrics, and length in seconds. Nothing is uploaded to a server and no sign-up is required.',
  },
];

export default function Home() {
  const jsonLd = buildSchemaGraph([
    webApplicationSchema({
      name: 'Resumer.cv — Free ATS Resume Builder',
      description:
        'A free, privacy-first resume builder and ATS scanner that helps you create ATS-friendly PDF resumes with no watermark and no sign-up.',
      path: '/',
    }),
    faqPageSchema(HOME_FAQS),
    breadcrumbSchema([{ name: 'Home', path: '/' }]),
  ]);

  return (
    <div className="flex w-full max-w-full flex-col items-center justify-center px-4 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <div className="mx-auto max-w-4xl py-12 text-center sm:py-20">
        <h1 className="mb-5 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:mb-6 sm:text-5xl md:text-6xl">
          Build a World-Class Resume.{' '}
          <span className="block text-blue-600 sm:inline">100% Free. No Sign-Up.</span>
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-gray-600 sm:mb-10 sm:text-xl">
          Tired of "free" resume builders that ask for your credit card at the last second?
          Create an ATS-friendly, professional resume right in your browser. Instant PDF download, zero paywalls.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
          <Link
            href="/free-resume-builder"
            className="bg-blue-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg"
          >
            Create My Resume Now
          </Link>
          <Link
            href="/free-ats-scanner"
            className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors"
          >
            Check My ATS Score
          </Link>
          <Link
            href="/roast-my-resume"
            className="bg-gradient-to-r from-red-600 to-orange-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:from-red-700 hover:to-orange-700 transition-colors shadow-lg"
          >
            Roast My Resume 🔥
          </Link>
          <Link
            href="/ats-friendly-resume-templates"
            className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors"
          >
            View Free Templates
          </Link>
        </div>
      </div>

      {/* Why Choose Us / SEO Content Section */}
      <section
        id="why-resumer"
        className="mx-auto w-full max-w-6xl border-t border-gray-200 px-4 py-12 scroll-mt-20 sm:py-16"
      >
        <div className="mb-10 text-center sm:mb-16">
          <h2 className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl">Why use resumer.cv?</h2>
          <p className="mx-auto max-w-2xl text-base text-gray-600 sm:text-lg">
            We built this tool because getting a job is hard enough. Paying $20 to download your own resume shouldn't be part of the process.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-10">
          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8">
            <div className="mb-4 text-3xl" aria-hidden="true">🚫</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">No Paywalls, Ever</h3>
            <p className="text-gray-600 leading-relaxed">
              Have you ever spent hours perfecting a resume only to hit a paywall when clicking download? Not here.
              Our builder generates clean, watermark-free PDFs instantly.
            </p>
          </div>

          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8">
            <div className="mb-4 text-3xl" aria-hidden="true">🤖</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">ATS-Optimized Formats</h3>
            <p className="text-gray-600 leading-relaxed">
              Applicant Tracking Systems (ATS) reject complex designs. Our templates use standard single-column
              formats, clear hierarchy, and ATS-readable fonts to ensure human recruiters actually see your CV.
            </p>
          </div>

          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8">
            <div className="mb-4 text-3xl" aria-hidden="true">🔒</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">100% Privacy Focused</h3>
            <p className="text-gray-600 leading-relaxed">
              Your data stays in your browser. We don't require an account, we don't save your email,
              and we don't store your personal work history on our servers.
            </p>
          </div>
        </div>
      </section>

      {/* Core tools cluster links */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
          <Link
            href="/free-resume-builder"
            className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-blue-500 hover:shadow-md sm:p-7"
          >
            <h3 className="mb-2 text-lg font-bold text-gray-900 group-hover:text-blue-600">Free Resume Builder</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              Use our online resume maker to build a clean, ATS-friendly resume and download a watermark-free PDF.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-600">
              Start building <span aria-hidden="true">&rarr;</span>
            </span>
          </Link>
          <Link
            href="/roast-my-resume"
            className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-orange-500 hover:shadow-md sm:p-7"
          >
            <h3 className="mb-2 text-lg font-bold text-gray-900 group-hover:text-orange-600">Free Resume Roast</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              Get a brutally honest 6-second recruiter critique, catch cringey buzzwords, and copy instant bullet rewrites.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-orange-600">
              Roast my resume <span aria-hidden="true">&rarr;</span>
            </span>
          </Link>
          <Link
            href="/ats-friendly-resume-templates"
            className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-blue-500 hover:shadow-md sm:p-7"
          >
            <h3 className="mb-2 text-lg font-bold text-gray-900 group-hover:text-blue-600">ATS-Friendly Resume Templates</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              Browse modern resume templates and simple CV templates free to edit, including formats for freshers.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-600">
              View templates <span aria-hidden="true">&rarr;</span>
            </span>
          </Link>
        </div>

        {/* Popular role template links */}
        <div className="mt-10 border-t border-gray-200 pt-10">
          <div className="mb-5 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
            <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
              Popular ATS resume templates
            </h2>
            <Link
              href="/ats-friendly-resume-templates"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              View all templates <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {[
              { id: 'software-engineer', label: 'Software Engineer resume template' },
              { id: 'data-analyst', label: 'Data Analyst resume template' },
              { id: 'registered-nurse', label: 'Registered Nurse resume template' },
              { id: 'ui-ux-designer', label: 'UI/UX Designer resume template' },
              { id: 'mechanical-engineer', label: 'Mechanical Engineer resume template' },
              { id: 'fresh-graduate', label: 'Fresh Graduate resume template' },
            ].map((role) => (
              <Link
                key={role.id}
                href={`/ats-friendly-resume-templates/${role.id}`}
                className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-800 shadow-sm transition-all hover:border-blue-500 hover:text-blue-600"
              >
                <span>{role.label}</span>
                <span aria-hidden="true" className="text-blue-600">&rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ for SEO */}
      <section
        id="faq"
        className="mx-auto mb-10 w-full max-w-4xl border-t border-gray-200 px-4 py-12 scroll-mt-20 sm:py-16"
      >
        <h2 className="mb-6 text-center text-2xl font-bold text-gray-900 sm:mb-8 sm:text-3xl">
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white">
          {HOME_FAQS.map((item) => (
            <details key={item.question} className="group px-6 py-5 open:bg-gray-50/60">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
                <h3 className="text-base font-bold text-gray-900">{item.question}</h3>
                <span className="shrink-0 text-gray-400 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}