import Link from 'next/link';
import type { Metadata } from 'next';
import ResumeWorkspace from '@/components/builder/ResumeWorkspace';
import {
  SectionHeading,
  BenefitGrid,
  HowItWorks,
  FaqAccordion,
  TopicClusterLinks,
  TrustStrip,
} from '@/components/seo/SeoContentSections';
import {
  buildSchemaGraph,
  webApplicationSchema,
  faqPageSchema,
  howToSchema,
  breadcrumbSchema,
} from '@/lib/seo-schema';

export const metadata: Metadata = {
  title: { absolute: 'Free Resume Builder | ATS-Friendly Online Resume Maker' },
  description:
    'Upload your old PDF resume and convert it to a modern, ATS-friendly resume in seconds. Free, no watermark, no sign-up, instant PDF download.',
  alternates: { canonical: 'https://www.resumer.cv/free-resume-builder' },
  openGraph: {
    title: 'Free Resume Builder | ATS-Friendly Online Resume Maker',
    description:
      'Build a resume online free with our ATS-friendly resume builder. No watermark, no sign-up, instant PDF download.',
    url: 'https://www.resumer.cv/free-resume-builder',
    siteName: 'Resumer.cv',
    type: 'website',
    images: [
      {
        url: 'https://www.resumer.cv/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Resumer.cv free ATS-friendly resume builder',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Resume Builder | ATS-Friendly Online Resume Maker',
    description:
      'Build a resume online free with our ATS-friendly resume builder. No watermark, no sign-up, instant PDF download.',
    images: ['https://www.resumer.cv/opengraph-image'],
  },
};

const BENEFITS = [
  {
    icon: '💸',
    title: '100% Free, No Catch',
    copy: 'Every feature is free. No credit card, no premium tier, no surprise paywall at the download button.',
  },
  {
    icon: '📄',
    title: 'Instant PDF Download',
    copy: 'Export a clean, print-ready PDF the moment your resume looks right. No email gate, no waiting.',
  },
  {
    icon: '🚫',
    title: 'No Watermark',
    copy: 'Your document is yours. Nothing is stamped on the page, so recruiters see only your work.',
  },
  {
    icon: '🔒',
    title: 'No Sign-Up Required',
    copy: 'Open the builder and start typing. Your details stay in your browser, not on a server.',
  },
];

const STEPS = [
  {
    title: 'Upload your old PDF (or start fresh)',
    copy: 'Drop in your existing PDF resume and we instantly parse your details and auto-fill every editor field — all in your browser. Prefer a blank start? Clear the demo with one click.',
  },
  {
    title: 'Review the auto-filled resume',
    copy: 'Your live preview transforms into a modern, professionally formatted resume right away. Click any field to fine-tune wording, add bullet points, or switch templates.',
  },
  {
    title: 'Tailor for the job',
    copy: 'Run your draft through the free ATS scanner to check keyword match before you send it to a recruiter.',
  },
  {
    title: 'Download your PDF',
    copy: 'Hit download and save an ATS-friendly PDF instantly. No watermark, no sign-up, no extra steps.',
  },
];

const FAQS = [
  {
    question: 'Can I upload my old PDF resume and convert it?',
    answer:
      'Yes. Drop your existing PDF into the builder and it parses your name, contact details, summary, work experience, education, and skills entirely in your browser, then renders a modern formatted resume you can edit and download instantly. Nothing is uploaded to a server.',
  },
  {
    question: 'Is my uploaded resume private?',
    answer:
      'Completely. PDF parsing runs 100% in your browser using client-side code. Your file is never sent to a server, stored, or shared, so your personal information stays on your device.',
  },
  {
    question: 'Is this resume builder really free?',
    answer:
      'Yes. Our free resume builder has no paid tier and no download fee. The site is supported by standard ad placements, so you can build and download an unlimited number of resumes at no cost.',
  },
  {
    question: 'Do I need to create an account?',
    answer:
      'No sign-up is required. You can build a resume online free, edit it, and export a PDF without giving us an email address or password. Your data stays in your browser.',
  },
  {
    question: 'Will my resume have a watermark?',
    answer:
      'Never. We do not stamp any branding, logo, or watermark on your document. It is a clean, no watermark resume creator that produces a professional file you can send straight to employers.',
  },
  {
    question: 'Is this an ATS-friendly resume builder?',
    answer:
      'Yes. Every template uses a single-column layout, standard section headings, and readable fonts that Applicant Tracking Systems parse correctly. You can verify the result with our free ATS scanner.',
  },
  {
    question: 'Can I build a resume on my phone?',
    answer:
      'The builder is responsive and works in any modern mobile browser. You can create, edit, and download your resume from a phone, tablet, or desktop without installing anything.',
  },
  {
    question: 'What format can I download?',
    answer:
      'You download a PDF, which is the safest format for job applications because it keeps your layout intact on every device. Just use the built-in export button.',
  },
];

export default function FreeResumeBuilderPage() {
  const jsonLd = buildSchemaGraph([
    webApplicationSchema({
      name: 'Free Resume Builder — Resumer.cv',
      description:
        'A free online resume maker that builds ATS-friendly, watermark-free PDF resumes directly in your browser with no sign-up.',
      path: '/free-resume-builder',
    }),
    howToSchema({
      name: 'How to build a resume online for free',
      description:
        'Follow four simple steps to create an ATS-friendly resume and download it as a clean PDF.',
      steps: STEPS.map((step) => ({ name: step.title, text: step.copy })),
    }),
    faqPageSchema(FAQS),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Free Resume Builder', path: '/free-resume-builder' },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ABOVE THE FOLD — tool stays first and fast */}
      <section className="border-b border-gray-200 bg-gray-50">
        <div className="mx-auto max-w-7xl px-3 pb-4 pt-6 sm:px-4 sm:pt-8">
          <div data-print-hide className="mb-5 max-w-3xl">
            <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Free Resume Builder: Build a Job-Winning Resume Online
            </h1>
            <p className="mt-3 text-base leading-relaxed text-gray-600 sm:text-lg">
              Upload your old PDF and convert it to a modern, ATS-friendly resume in seconds — or
              build from scratch. No watermark, no sign-up, and an instant PDF download when you are done.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-2 pb-8 sm:px-4">
          <ResumeWorkspace />
        </div>
      </section>

      {/* SEO CONTENT BELOW THE TOOL */}
      <div data-print-hide className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:space-y-20 sm:py-20">
        <section>
          <SectionHeading
            eyebrow="How it works"
            title="Build a resume online free in four steps"
            intro="You do not need design skills or a paid subscription. Our free resume builder keeps the process short so you can focus on the job hunt."
          />
          <div className="mt-12">
            <HowItWorks steps={STEPS} />
          </div>
        </section>

        <section>
          <SectionHeading
            eyebrow="Why builders are switching"
            title="Key benefits of our online resume maker"
            intro="Everything a modern job seeker needs to create, refine, and export a professional CV without spending a cent."
          />
          <div className="mt-12">
            <BenefitGrid benefits={BENEFITS} />
          </div>
        </section>

        <section className="mx-auto max-w-3xl space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Why an ATS-friendly resume builder matters
          </h2>
          <p className="leading-relaxed text-gray-600">
            Most mid-size and enterprise employers run applications through an Applicant Tracking
            System before a human ever reads them. These systems are literal: they look for standard
            section headings, a simple single-column flow, and plain text they can parse. A
            beautifully designed two-column resume with graphics can score near zero, while a clean,
            well-structured document sails through. Our ATS-friendly resume builder is built around
            that reality. Every template uses predictable headings like Work Experience, Education,
            and Skills so the software reads your history correctly.
          </p>
          <p className="leading-relaxed text-gray-600">
            The good news is that a resume that passes an ATS is also easier for busy recruiters to
            scan. Strong action verbs, measurable results, and honest keywords do double duty. When
            you build a resume online free with our tool, you get a layout that is both machine-safe
            and human-readable. If you want a second opinion before you apply, paste your draft into
            the{' '}
            <Link
              href="/free-ats-scanner"
              className="font-semibold text-blue-600 underline decoration-blue-200 underline-offset-2 hover:text-blue-700"
            >
              free ATS resume checker
            </Link>{' '}
            to see your keyword match and fix any gaps.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            Tips for a resume that gets interviews
          </h2>
          <p className="leading-relaxed text-gray-600">
            Lead each bullet with a strong verb and finish with a number. “Managed a team” is
            forgettable; “Led a team of eight to cut support response time by 30%” earns a call.
            Mirror the exact keywords from the job posting, but only where they are true for you.
            Keep your resume to one page if you have less than a decade of experience, and two pages
            at most otherwise. Recruiters skim, so put your strongest, most relevant achievements in
            the top third of the page.
          </p>

          <h3 className="text-xl font-bold text-gray-900">Start from a proven template</h3>
          <p className="leading-relaxed text-gray-600">
            If a blank page slows you down, load a role-specific sample and edit it. Browse our{' '}
            <Link
              href="/ats-friendly-resume-templates"
              className="font-semibold text-blue-600 underline decoration-blue-200 underline-offset-2 hover:text-blue-700"
            >
              ATS-friendly resume templates
            </Link>{' '}
            for ready-made formats built for software engineers, nurses, marketers, freshers, and
            more. Every template opens directly in the builder above, so you can adjust the wording
            and download in minutes.
          </p>
        </section>

        <TopicClusterLinks
          title="Related free tools"
          links={[
            {
              href: '/roast-my-resume',
              label: 'Free Resume Roast',
              copy: 'Get an unfiltered 6-second recruiter critique, buzzword audit, and instant bullet rewrites.',
            },
            {
              href: '/free-ats-scanner',
              label: 'Free ATS Resume Checker',
              copy: 'Score your resume for keyword match, action verbs, and formatting before you apply.',
            },
            {
              href: '/ats-friendly-resume-templates',
              label: 'ATS-Friendly Resume Templates',
              copy: 'Browse modern, simple CV templates free to edit and download for every role.',
            },
          ]}
        />

        <section>
          <SectionHeading
            eyebrow="People also ask"
            title="Frequently asked questions"
            intro="Straight answers to what job seekers ask most before building a resume."
          />
          <div className="mt-12">
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <TrustStrip
          points={[
            {
              title: 'Privacy first',
              copy: 'Your resume data is processed securely in your browser and never stored, sold, or shared.',
            },
            {
              title: 'Built for modern hiring',
              copy: 'Formats follow the structure real ATS platforms expect, so your resume is parsed accurately.',
            },
            {
              title: 'Honest tools',
              copy: 'No dark patterns, no hidden fees, and no watermark. What you see is what you download.',
            },
          ]}
        />
      </div>
    </>
  );
}