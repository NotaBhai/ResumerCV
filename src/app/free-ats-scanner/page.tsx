import Link from 'next/link';
import type { Metadata } from 'next';
import ATSScannerTool from '@/components/features/ATSScannerTool';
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
  title: { absolute: 'Free ATS Resume Checker | Check Your ATS Score Online' },
  description:
    'Run a free ATS scan on your resume in seconds. Check your ATS score, keyword match, and formatting with our private resume keyword scanner. No sign-up.',
  alternates: { canonical: 'https://resumer.cv/free-ats-scanner' },
  openGraph: {
    title: 'Free ATS Resume Checker | Check Your ATS Score Online',
    description:
      'Run a free ATS scan on your resume in seconds. Check your ATS score, keyword match, and formatting with our private resume keyword scanner.',
    url: 'https://resumer.cv/free-ats-scanner',
    siteName: 'Resumer.cv',
    type: 'website',
    images: [
      {
        url: 'https://resumer.cv/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Resumer.cv free ATS resume checker',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free ATS Resume Checker | Check Your ATS Score Online',
    description:
      'Run a free ATS scan on your resume in seconds. Check your ATS score, keyword match, and formatting with our private scanner.',
    images: ['https://resumer.cv/opengraph-image'],
  },
};

const BENEFITS = [
  {
    icon: '⚡',
    title: 'Instant ATS Score',
    copy: 'Get a clear 0–100 score for keyword match, action verbs, metrics, and length in one click.',
  },
  {
    icon: '🎯',
    title: 'Job-Specific Matching',
    copy: 'Paste the job description and see exactly which keywords your resume is missing.',
  },
  {
    icon: '🔒',
    title: 'Runs in Your Browser',
    copy: 'Your resume text never leaves your device. Nothing is uploaded, stored, or shared.',
  },
  {
    icon: '🆓',
    title: 'Free, No Sign-Up',
    copy: 'Scan as many resumes as you want. No account, no credit card, no limits.',
  },
];

const STEPS = [
  {
    title: 'Upload your resume PDF',
    copy: 'Drag and drop your resume PDF and we instantly extract the text in your browser. You can also paste text from any Word or PDF file.',
  },
  {
    title: 'Add the job description',
    copy: 'Paste the posting you are applying to for a keyword match score. It is optional, but it makes the scan far more accurate.',
  },
  {
    title: 'Run the ATS scan',
    copy: 'Click to scan. The tool checks keywords, action verbs, numbers, and length, then combines them into one overall score.',
  },
  {
    title: 'Fix the gaps and rescan',
    copy: 'Add the missing keywords and metrics the report flags, then scan again until your score is where you want it.',
  },
];

const FAQS = [
  {
    question: 'Can I upload my resume PDF directly?',
    answer:
      'Yes. Drag and drop your PDF into the scanner and the text is extracted automatically, entirely in your browser. No file is ever uploaded to a server, so your resume stays private.',
  },
  {
    question: 'What is an ATS resume checker?',
    answer:
      'An ATS resume checker compares your resume against the way Applicant Tracking Systems read and rank documents. It highlights keyword gaps, weak formatting, and missing metrics so your resume is more likely to reach a human recruiter.',
  },
  {
    question: 'Is this ATS scanner really free?',
    answer:
      'Yes. Our free ATS scanner has no paid tier and no scan limit. You can run a CV ATS test as many times as you like without creating an account or entering payment details.',
  },
  {
    question: 'What ATS score should I aim for?',
    answer:
      'Aim for 75 or higher. Anything above that usually means strong keyword alignment and solid formatting. If you score between 50 and 75, address the flagged keywords and add measurable results, then rescan.',
  },
  {
    question: 'Does the scanner upload my resume?',
    answer:
      'No. The entire scan runs in your browser using client-side code. Your resume text is never sent to a server, stored, or shared, which makes it a genuinely private resume keyword scanner.',
  },
  {
    question: 'Which resume keywords should I include?',
    answer:
      'Use the exact skills and tools named in the job description, such as software names, certifications, and role-specific duties. Place them naturally in your summary, skills, and work history rather than stuffing a separate list.',
  },
  {
    question: 'Do I need a job description to scan?',
    answer:
      'It is optional but strongly recommended. Without a job description, the scanner scores your resume on action verbs, metrics, and length. With one, it also measures keyword match, which is the strongest predictor of ATS ranking.',
  },
];

export default function FreeAtsScannerPage() {
  const jsonLd = buildSchemaGraph([
    webApplicationSchema({
      name: 'Free ATS Resume Checker — Resumer.cv',
      description:
        'A free, private ATS resume checker that scores keyword match, action verbs, metrics, and length entirely in your browser.',
      path: '/free-ats-scanner',
      ratingValue: '4.9',
      ratingCount: '2043',
    }),
    howToSchema({
      name: 'How to check your resume ATS score for free',
      description:
        'Follow four steps to scan your resume, see your ATS score, and fix keyword gaps before applying.',
      steps: STEPS.map((step) => ({ name: step.title, text: step.copy })),
    }),
    faqPageSchema(FAQS),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Free ATS Resume Checker', path: '/free-ats-scanner' },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ABOVE THE FOLD — scanner first */}
      <section className="border-b border-gray-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 pb-4 pt-8 sm:pt-10">
          <div className="mb-6 max-w-3xl">
            <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Free ATS Resume Checker: Scan Your ATS Score Instantly
            </h1>
            <p className="mt-3 text-base leading-relaxed text-gray-600 sm:text-lg">
              Upload your resume PDF, add the job description, and get a free ATS score in seconds.
              This private resume keyword scanner runs entirely in your browser.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-10">
          <ATSScannerTool />
        </div>
      </section>

      {/* SEO CONTENT BELOW THE TOOL */}
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:space-y-20 sm:py-20">
        <section>
          <SectionHeading
            eyebrow="How it works"
            title="How to check your resume ATS score"
            intro="A quick, four-step scan gives you a clear picture of how an Applicant Tracking System is likely to rank your resume."
          />
          <div className="mt-8 sm:mt-12">
            <HowItWorks steps={STEPS} />
          </div>
        </section>

        <section>
          <SectionHeading
            eyebrow="Why scan before you apply"
            title="Key benefits of our free ATS scanner"
            intro="Catch the problems that quietly sink applications before you send another one into the void."
          />
          <div className="mt-8 sm:mt-12">
            <BenefitGrid benefits={BENEFITS} />
          </div>
        </section>

        <section className="mx-auto max-w-3xl space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">
            What an ATS actually looks for
          </h2>
          <p className="leading-relaxed text-gray-600">
            An Applicant Tracking System is software that reads resumes, extracts structured data,
            and ranks candidates against a role. It is not trying to be unfair. It is trying to
            parse thousands of documents quickly, and it only understands predictable input. That
            means standard section headings, a readable single-column layout, and keywords that match
            the job. When your resume uses tables, text boxes, or graphics, the parser can scramble
            the content or drop it entirely, and your application gets filtered before a recruiter
            sees a single line.
          </p>
          <p className="leading-relaxed text-gray-600">
            Our ATS resume checker reflects those realities. It measures keyword coverage against the
            job description, checks for strong action verbs, flags missing numbers, and warns you when
            your resume is too short or too long. Rather than guessing why you are not hearing back,
            you get a concrete list of fixes. If the scan surfaces real formatting issues, rebuild the
            document in the{' '}
            <Link
              href="/free-resume-builder"
              className="font-semibold text-blue-600 underline decoration-blue-200 underline-offset-2 hover:text-blue-700"
            >
              free resume builder
            </Link>{' '}
            so it starts from a clean, parse-friendly structure.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            How to improve a low ATS score
          </h2>
          <p className="leading-relaxed text-gray-600">
            Start with the keyword gap the report lists. Work the most important missing terms into
            your summary and work history, phrased honestly. Then push more of your bullets toward
            measurable results: percentages, dollar amounts, time saved, or team size. Swap weak
            phrasing like “responsible for” for action verbs such as “led,” “built,” or “improved.”
            Finally, keep the resume between roughly 200 and 800 words. Each rescan updates your CV
            ATS test score so you can see the impact of every change.
          </p>

          <h3 className="text-xl font-bold text-gray-900">
            Pair the scan with a clean template
          </h3>
          <p className="leading-relaxed text-gray-600">
            The easiest way to lift your score is to start from a layout that already avoids common
            parsing problems. Browse our{' '}
            <Link
              href="/ats-friendly-resume-templates"
              className="font-semibold text-blue-600 underline decoration-blue-200 underline-offset-2 hover:text-blue-700"
            >
              ATS-friendly resume templates
            </Link>{' '}
            to find a simple, single-column format for your role, edit it in the builder, and rescan
            to confirm the improvement.
          </p>
        </section>

        <TopicClusterLinks
          title="Fix your resume next"
          links={[
            {
              href: '/roast-my-resume',
              label: 'Free Resume Roast',
              copy: 'Get a brutally honest 6-second recruiter critique, cliché scan, and before-and-after bullet rewrites.',
            },
            {
              href: '/free-resume-builder',
              label: 'Free Resume Builder',
              copy: 'Rebuild your resume in an ATS-friendly layout and fix formatting issues the scan reveals.',
            },
            {
              href: '/ats-friendly-resume-templates',
              label: 'ATS-Friendly Resume Templates',
              copy: 'Start from a clean, single-column template that avoids the parsing problems behind low scores.',
            },
          ]}
        />

        <section>
          <SectionHeading
            eyebrow="People also ask"
            title="ATS scanner FAQs"
            intro="Answers to the questions job seekers ask most about ATS scores and resume scanning."
          />
          <div className="mt-8 sm:mt-12">
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <TrustStrip
          points={[
            {
              title: 'Privacy first',
              copy: 'Your resume data is processed securely and never stored, uploaded, or sold. The scan runs on your device.',
            },
            {
              title: 'Built on hiring standards',
              copy: 'Scoring mirrors the keyword and formatting signals real ATS platforms and recruiters rely on.',
            },
            {
              title: 'Transparent scoring',
              copy: 'Every number in your report is explained, so you know exactly what to fix and why.',
            },
          ]}
        />
      </div>
    </>
  );
}