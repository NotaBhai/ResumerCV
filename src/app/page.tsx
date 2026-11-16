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
  alternates: { canonical: 'https://resumer.cv' },
  openGraph: {
    title: 'Resumer.cv | Free ATS Resume Builder & ATS Scanner',
    description:
      'Build a resume online free with our ATS-friendly resume builder and check your ATS score instantly. No watermark, no sign-up.',
    url: 'https://resumer.cv',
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
      'Yes, it is completely free. We monetize the site through standard, non-intrusive ad spaces rather than charging users. You can download your PDF without entering a credit card or creating an account.',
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
      'Paste your resume text into our free ATS scanner. It scores keyword match, action verbs, metrics, and length in seconds, entirely in your browser, with no upload and no sign-up.',
  },
];

export default function Home() {
  const jsonLd = buildSchemaGraph([
    webApplicationSchema({
      name: 'Resumer.cv — Free ATS Resume Builder',
      description:
        'A free, privacy-first resume builder and ATS scanner that helps you create ATS-friendly PDF resumes with no watermark and no sign-up.',
      path: '/',
      ratingValue: '4.8',
      ratingCount: '3120',
    }),
    faqPageSchema(HOME_FAQS),
    breadcrumbSchema([{ name: 'Home', path: '/' }]),
  ]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <div className="text-center py-20 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
          Build a World-Class Resume. <br /> <span className="text-blue-600">100% Free. No Sign-Up.</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Tired of "free" resume builders that ask for your credit card at the last second?
          Create an ATS-friendly, professional resume right in your browser. Instant PDF download, zero paywalls.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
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
        className="w-full max-w-6xl mx-auto py-16 px-4 border-t border-gray-200 scroll-mt-20"
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Why use resumer.cv?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We built this tool because getting a job is hard enough. Paying $20 to download your own resume shouldn't be part of the process.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <div className="text-3xl mb-4" aria-hidden="true">🚫</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">No Paywalls, Ever</h3>
            <p className="text-gray-600 leading-relaxed">
              Have you ever spent hours perfecting a resume only to hit a paywall when clicking download? Not here.
              Our builder generates clean, watermark-free PDFs instantly.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <div className="text-3xl mb-4" aria-hidden="true">🤖</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">ATS-Optimized Formats</h3>
            <p className="text-gray-600 leading-relaxed">
              Applicant Tracking Systems (ATS) reject complex designs. Our templates use standard single-column
              formats, clear hierarchy, and ATS-readable fonts to ensure human recruiters actually see your CV.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <div className="text-3xl mb-4" aria-hidden="true">🔒</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">100% Privacy Focused</h3>
            <p className="text-gray-600 leading-relaxed">
              Your data stays in your browser. We don't require an account, we don't save your email,
              and we don't store your personal work history on our servers.
            </p>
          </div>
        </div>
      </section>

      {/* Core tools cluster links */}
      <section className="w-full max-w-6xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/free-resume-builder"
            className="group rounded-xl border border-gray-200 bg-white p-7 shadow-sm transition-all hover:border-blue-500 hover:shadow-md"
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
            href="/ats-friendly-resume-templates"
            className="group rounded-xl border border-gray-200 bg-white p-7 shadow-sm transition-all hover:border-blue-500 hover:shadow-md"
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
      </section>

      {/* FAQ for SEO */}
      <section
        id="faq"
        className="w-full max-w-4xl mx-auto py-16 px-4 border-t border-gray-200 mb-10 scroll-mt-20"
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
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