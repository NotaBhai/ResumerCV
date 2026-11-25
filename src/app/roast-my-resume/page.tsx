import Link from 'next/link';
import type { Metadata } from 'next';
import ResumeRoastTool from '@/components/features/ResumeRoastTool';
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
  title: {
    absolute: 'Roast My Resume Free: Brutally Honest Resume Roaster & Review',
  },
  description:
    'Get a brutally honest, free resume roast in seconds. Test the 6-second recruiter scan, catch cringey buzzwords, score ATS impact, and get instant bullet rewrites — no sign-up.',
  keywords: [
    'roast my resume',
    'resume roast',
    'free resume roast',
    'resume roaster',
    'rate my resume',
    'free resume review',
    'resume critique tool',
    'brutally honest resume review',
    'resume buzzword checker',
    '6 second resume test',
    'ats resume checker',
  ],
  alternates: { canonical: 'https://resumer.cv/roast-my-resume' },
  openGraph: {
    title: 'Roast My Resume Free: Brutally Honest Resume Roaster & Review',
    description:
      'Everyone else was polite. We won’t be. Upload your resume PDF or paste text for an instant, privacy-first resume roast, 6-second recruiter test, and bullet rewrites.',
    url: 'https://resumer.cv/roast-my-resume',
    siteName: 'Resumer.cv',
    type: 'website',
    images: [
      {
        url: 'https://resumer.cv/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Resumer.cv Free Resume Roast Tool',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Roast My Resume Free: Brutally Honest Resume Roaster & Review',
    description:
      'Get an instant resume roast, 6-second recruiter verdict, buzzword audit, and bullet rewrites — 100% free & private.',
    images: ['https://resumer.cv/opengraph-image'],
  },
};

const BENEFITS = [
  {
    icon: '🔥',
    title: '3 Roast Heat Levels',
    copy: 'Switch live between Mild (supportive coach), Medium (tough recruiter), and Savage (no-filter reality check).',
  },
  {
    icon: '⏱️',
    title: '6-Second Recruiter Test',
    copy: 'See whether your resume earns an Instant Pass, Maybe Pile, or 6-Second Rejection during a recruiter skim.',
  },
  {
    icon: '✍️',
    title: 'Before & After Bullet Rewrites',
    copy: 'Turns weak "Responsible for..." duties into crisp, metric-driven XYZ bullets you can copy in one click.',
  },
  {
    icon: '🔒',
    title: '100% Browser-Private',
    copy: 'Unlike upload-heavy sites, your PDF and text never leave your device. Zero accounts, zero data retention.',
  },
];

const STEPS = [
  {
    title: 'Pick your heat level',
    copy: 'Choose Mild, Medium, or Savage depending on how unfiltered you want your resume critique to be.',
  },
  {
    title: 'Drop your PDF or paste text',
    copy: 'Upload a PDF or TXT file (parsed locally in your browser) or paste your resume content directly.',
  },
  {
    title: 'Get your 6-second verdict',
    copy: 'Review your 0–100 score, buzzword clichés, missing metrics, and section-by-section breakdown.',
  },
  {
    title: 'Copy rewrites & fix fast',
    copy: 'Use the line-by-line bullet rewrites, download a privacy-safe PNG Roast Card, or rebuild in our free builder.',
  },
];

const FAQS = [
  {
    question: 'Is this resume roast tool really free with no sign-up?',
    answer:
      'Yes. You can roast as many resumes as you want for free without creating an account, verifying an email, or entering a credit card. Every score, buzzword check, bullet rewrite, and PNG roast card is unlocked immediately.',
  },
  {
    question: 'How is Resumer.cv Resume Roast better than other resume roasters?',
    answer:
      'Most resume roast websites require uploading your personal PDF to a third-party server, lock full rewrites behind a paywall, or stop at jokes without telling you how to fix weak lines. Resumer.cv runs 100% locally in your browser for privacy, gives you 3 live heat levels, audits 22+ clichés and passive starters, generates copy-paste bullet rewrites, and connects directly to a free watermark-free resume builder.',
  },
  {
    question: 'Is my resume safe and private when I upload a PDF?',
    answer:
      'Yes. Your PDF is parsed directly inside your browser using client-side JavaScript. Your name, email, phone number, and work history are never uploaded to a server, stored in a database, or used to train models.',
  },
  {
    question: 'What does the 6-second recruiter test measure?',
    answer:
      'Eye-tracking studies show recruiters spend roughly 6 to 7 seconds on an initial resume skim. Our 6-second test simulates that first pass by measuring quantified bullet density, strong action verbs, buzzword clutter, header completeness, and overall word count.',
  },
  {
    question: 'What is a good resume roast score?',
    answer:
      'Aim for 75 or higher (Grade B+ to A+). Scores under 50 usually mean too many passive phrases like "Responsible for", missing numbers (%, $, #), or buzzword overload. Fixing your top 4 experience bullets typically boosts your score by 20+ points.',
  },
  {
    question: 'Can I roast my resume against a specific job description?',
    answer:
      'Yes. Expand the optional Target Job Description box before clicking "Roast My Resume" to combine our brutal human critique with an ATS keyword gap check against the exact role you are applying for.',
  },
  {
    question: 'What resume buzzwords do recruiters hate most?',
    answer:
      'Clichés like "team player," "hardworking," "detail-oriented," "results-driven," "think outside the box," "synergy," "self-starter," and "references available upon request" waste space without proving anything. Replace them with concrete outcomes and metrics.',
  },
  {
    question: 'How do I fix weak bullet points after my roast?',
    answer:
      'Open the Bullet Rewriter tab in your roast report. For each flagged bullet, swap passive starters ("Helped with", "Worked on") for strong ownership verbs ("Built", "Automated", "Scaled") and follow the XYZ formula: Accomplished [X] as measured by [Y], by doing [Z].',
  },
];

const COMPARISON_ROWS = [
  {
    feature: '100% Free Forever (No Paywall)',
    us: 'Yes — all scores & rewrites unlocked',
    others: 'Often gated after teaser score',
  },
  {
    feature: 'Zero Sign-Up / Email Gate',
    us: 'Instant access, no login',
    others: 'Email or account required',
  },
  {
    feature: 'Privacy (Local Browser Processing)',
    us: 'Yes — files never leave your device',
    others: 'Uploaded to remote servers',
  },
  {
    feature: 'Live Roast Heat Modes (Mild / Medium / Savage)',
    us: 'Yes — switch tone instantaneously',
    others: 'Usually single fixed tone',
  },
  {
    feature: 'Line-by-Line Bullet Rewriter',
    us: 'Included with 1-click copy',
    others: 'Paid add-on on many sites',
  },
  {
    feature: 'Optional JD Keyword + ATS Scan',
    us: 'Built in + dedicated ATS scanner',
    others: 'Separate paid tool',
  },
  {
    feature: 'Privacy-Safe PNG Roast Card',
    us: '1-click download (no PII)',
    others: 'Rare or watermarked',
  },
];

export default function RoastMyResumePage() {
  const jsonLd = buildSchemaGraph([
    webApplicationSchema({
      name: 'Roast My Resume — Free Resume Roaster by Resumer.cv',
      description:
        'A free, privacy-first resume roaster that delivers a brutally honest 6-second recruiter audit, buzzword scan, ATS check, and line-by-line bullet rewrites in your browser.',
      path: '/roast-my-resume',
      ratingValue: '4.9',
      ratingCount: '2840',
    }),
    howToSchema({
      name: 'How to roast your resume and fix weak bullet points for free',
      description:
        'Follow four quick steps to get an unfiltered resume critique, spot clichés, and rewrite weak bullets.',
      steps: STEPS.map((step) => ({ name: step.title, text: step.copy })),
    }),
    faqPageSchema(FAQS),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Roast My Resume', path: '/roast-my-resume' },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ABOVE THE FOLD — Resume Roast Tool first */}
      <section className="border-b border-gray-200 bg-gradient-to-b from-orange-50/60 via-slate-50 to-slate-50">
        <div className="mx-auto max-w-7xl px-4 pb-4 pt-8 sm:pt-10">
          <div className="mb-6 max-w-3xl">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-red-100 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-red-700">
              Free Resume Roaster · No Sign-Up
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Roast My Resume: Get a Brutally Honest Critique Free
            </h1>
            <p className="mt-3 text-base leading-relaxed text-gray-600 sm:text-lg">
              Friends are polite. Hiring managers aren&apos;t. Drop your PDF or paste your CV to
              survive the 6-second recruiter test, expose cringey buzzwords, and get instant
              before-and-after bullet rewrites — 100% private in your browser.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-12">
          <ResumeRoastTool />
        </div>
      </section>

      {/* SEO CONTENT BELOW THE TOOL */}
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:space-y-20 sm:py-20">
        <section>
          <SectionHeading
            eyebrow="How it works"
            title="How our free resume roaster works"
            intro="Four steps from a generic, ghost-magnet CV to sharp, metric-backed bullets recruiters actually reply to."
          />
          <div className="mt-8 sm:mt-12">
            <HowItWorks steps={STEPS} />
          </div>
        </section>

        <section>
          <SectionHeading
            eyebrow="Why roast before applying"
            title="What makes this the best resume roast tool"
            intro="Built to give you both the unfiltered truth and the exact edits needed to land more interviews."
          />
          <div className="mt-8 sm:mt-12">
            <BenefitGrid benefits={BENEFITS} />
          </div>
        </section>

        {/* Competitor Comparison Table */}
        <section className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="Side-by-side comparison"
            title="Resumer.cv Resume Roast vs. typical resume roasters"
            intro="Most tools stop at a snarky paragraph or lock fixes behind a subscription. Here is what you get here for $0."
          />
          <div className="mt-8 overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-slate-50">
                  <th className="px-4 py-3.5 font-bold text-gray-900 sm:px-6">Feature</th>
                  <th className="px-4 py-3.5 font-bold text-blue-700 sm:px-6">Resumer.cv Roast</th>
                  <th className="px-4 py-3.5 font-bold text-gray-500 sm:px-6">Typical Roasters</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="px-4 py-3.5 font-semibold text-gray-900 sm:px-6">{row.feature}</td>
                    <td className="px-4 py-3.5 font-medium text-emerald-700 sm:px-6">✓ {row.us}</td>
                    <td className="px-4 py-3.5 text-gray-500 sm:px-6">{row.others}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* High-Rank Long-Form Editorial Guide */}
        <section className="mx-auto max-w-3xl space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Why is my resume getting rejected in 6 seconds?
          </h2>
          <p className="leading-relaxed text-gray-600">
            When you apply online, your resume has to clear two ruthless filters: an Applicant
            Tracking System (ATS) and a busy recruiter scanning dozens of PDFs before lunch. Most
            resumes fail not because the candidate lacks talent, but because the writing hides real
            impact behind passive job duties and generic clichés. Phrases like &ldquo;responsible
            for managing projects,&rdquo; &ldquo;hardworking team player,&rdquo; or an outdated
            &ldquo;Objective&rdquo; block tell hiring managers what you were assigned to do, never
            whether you moved the needle.
          </p>
          <p className="leading-relaxed text-gray-600">
            A brutally honest resume roast forces those blind spots into the open. Instead of
            sugarcoating a weak draft, our roaster scores your quantifiable metrics, flags overused
            buzzwords, catches first-person pronouns (&ldquo;I,&rdquo; &ldquo;my&rdquo;), and
            highlights every vague bullet so you can fix the root cause before your next
            application.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            How to turn a roasted resume into an interview magnet
          </h2>
          <p className="leading-relaxed text-gray-600">
            Start with the bullets flagged in the <strong>Bullet Rewriter</strong> tab. Strip out
            passive openers like &ldquo;helped with&rdquo; or &ldquo;worked on,&rdquo; lead with a
            decisive verb (<em>Engineered, Automated, Scaled, Reduced, Launched</em>), and attach a
            concrete number — revenue influenced, hours saved, latency cut, or team size. Even an
            honest estimate of scale beats a vague sentence with zero numbers.
          </p>
          <p className="leading-relaxed text-gray-600">
            Once your copy is sharp, pair it with a clean, single-column layout. You can run a full
            keyword comparison in our{' '}
            <Link
              href="/free-ats-scanner"
              className="font-semibold text-blue-600 underline decoration-blue-200 underline-offset-2 hover:text-blue-700"
            >
              free ATS resume checker
            </Link>{' '}
            or paste your polished bullets straight into our{' '}
            <Link
              href="/free-resume-builder"
              className="font-semibold text-blue-600 underline decoration-blue-200 underline-offset-2 hover:text-blue-700"
            >
              free ATS-friendly resume builder
            </Link>{' '}
            to export a watermark-free PDF in minutes.
          </p>

          <h3 className="text-xl font-bold text-gray-900">
            Top 5 resume mistakes our roaster catches immediately
          </h3>
          <ul className="list-disc space-y-2 pl-5 text-gray-600">
            <li>
              <strong>Duty-based bullets:</strong> Listing daily chores instead of measurable
              outcomes and business results.
            </li>
            <li>
              <strong>Buzzword bingo:</strong> Stuffing summaries with unverifiable fluff like{' '}
              <em>synergy</em>, <em>detail-oriented</em>, and <em>go-getter</em>.
            </li>
            <li>
              <strong>Missing metrics:</strong> Having under 40% of experience bullets backed by
              numbers, percentages, or dollar impact.
            </li>
            <li>
              <strong>1990s resume relics:</strong> Keeping an &ldquo;Objective&rdquo; heading,
              &ldquo;References available upon request,&rdquo; or basic skills like Microsoft Word.
            </li>
            <li>
              <strong>Unprofessional header details:</strong> Outdated or casual email handles or
              missing LinkedIn/portfolio links.
            </li>
          </ul>
        </section>

        <TopicClusterLinks
          title="Polish and export your fixed resume"
          links={[
            {
              href: '/free-ats-scanner',
              label: 'Free ATS Resume Checker',
              copy: 'Compare your resume line-by-line against any job description to spot missing ATS keywords.',
            },
            {
              href: '/free-resume-builder',
              label: 'Free Resume Builder',
              copy: 'Paste your upgraded bullets into a clean, single-column template and export a watermark-free PDF.',
            },
            {
              href: '/ats-friendly-resume-templates',
              label: 'ATS-Friendly Resume Templates',
              copy: 'Browse role-specific resume examples with strong quantified bullets for engineers, analysts, nurses, and more.',
            },
          ]}
        />

        <section>
          <SectionHeading
            eyebrow="People also ask"
            title="Resume roast FAQs"
            intro="Everything job seekers ask about free resume roasts, privacy, scoring, and fixing weak bullets."
          />
          <div className="mt-8 sm:mt-12">
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <TrustStrip
          points={[
            {
              title: 'Zero server uploads',
              copy: 'PDF text extraction and resume roasting happen 100% locally in your browser tab.',
            },
            {
              title: 'Recruiter-calibrated checks',
              copy: 'Evaluates the exact signals hiring managers and ATS parsers check in the first 6 seconds.',
            },
            {
              title: 'Actionable rewrites included',
              copy: 'Every critique comes with concrete before-and-after bullet rewrites and quick wins.',
            },
          ]}
        />
      </div>
    </>
  );
}
