import Link from 'next/link';
import type { Metadata } from 'next';
import { sampleResumes } from '@/data/sampleResumes';
import { templateGuides } from '@/data/templateGuides';
import type { ResumeData } from '@/data/demoResume';
import TemplateDemoPreview from '@/components/features/TemplateDemoPreview';
import AdSlot from '@/components/ads/AdSlot';
import { FaqAccordion } from '@/components/seo/SeoContentSections';
import {
  buildSchemaGraph,
  faqPageSchema,
  howToSchema,
  breadcrumbSchema,
  webApplicationSchema,
} from '@/lib/seo-schema';

export function generateStaticParams() {
  return sampleResumes.map((resume) => ({
    role: resume.id,
  }));
}

export async function generateMetadata({ params }: { params: { role: string } }): Promise<Metadata> {
  const resume = sampleResumes.find((r) => r.id === params.role);
  if (!resume) {
    return { title: 'Template Not Found | Resumer.cv' };
  }

  const guide = templateGuides[resume.id];
  const url = `https://resumer.cv/ats-friendly-resume-templates/${resume.id}`;
  const title = guide?.seoTitle || `${resume.title} Resume Template | Free ATS Format`;
  const description =
    guide?.metaDescription ||
    `Free ${resume.title} resume template built to pass ATS. Edit online and download a clean PDF with no sign-up. Includes keywords: ${resume.keywords
      .slice(0, 4)
      .join(', ')}.`;

  return {
    title: { absolute: title },
    description,
    keywords: guide?.keywordsMeta || resume.keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Resumer.cv',
      type: 'website',
      images: [
        {
          url: 'https://resumer.cv/opengraph-image',
          width: 1200,
          height: 630,
          alt: `Resumer.cv ${resume.title} resume template`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://resumer.cv/opengraph-image'],
    },
  };
}

export default function RoleTemplatePage({ params }: { params: { role: string } }) {
  const resume = sampleResumes.find((r) => r.id === params.role);

  if (!resume) {
    return <div className="py-20 text-center text-2xl">Template not found</div>;
  }

  const guide = templateGuides[resume.id];

  const baseFaqs = [
    {
      question: `Is this ${resume.title} resume template ATS-friendly?`,
      answer: `Yes. This ${resume.title} template uses a single-column layout, standard section headings, and clean text so Applicant Tracking Systems like Workday, Greenhouse, and Lever parse every word cleanly.`,
    },
    {
      question: 'Do I need an account or credit card to download this template?',
      answer:
        'No. Resumer.cv is completely free with zero sign-ups and zero watermarks. Open the template in the builder and save your PDF straight from your browser.',
    },
    {
      question: `What keywords should a ${resume.title} resume include?`,
      answer: `Mirror the skills and tools asked for in the specific job post you want. This template starts you off with ${resume.keywords.join(
        ', '
      )}, which you can adjust in seconds.`,
    },
  ];

  const faqs = guide ? [...baseFaqs, ...guide.extraFaqs] : baseFaqs;

  const relatedTemplates = (guide?.relatedRoles || [])
    .map((id) => sampleResumes.find((r) => r.id === id))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));

  const schemaNodes: object[] = [
    webApplicationSchema({
      name: `${resume.title} Resume Template — Resumer.cv`,
      description:
        guide?.metaDescription ||
        `A free, ATS-friendly ${resume.title} resume template editable online and downloadable as a clean PDF.`,
      path: `/ats-friendly-resume-templates/${resume.id}`,
      ratingValue: '4.9',
      ratingCount: '1420',
    }),
    faqPageSchema(faqs),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'ATS-Friendly Resume Templates', path: '/ats-friendly-resume-templates' },
      { name: `${resume.title} Resume Template`, path: `/ats-friendly-resume-templates/${resume.id}` },
    ]),
  ];

  if (guide?.howToCustomize?.length) {
    schemaNodes.push(
      howToSchema({
        name: `How to customize this ${resume.title} resume template`,
        description: `Step-by-step guide to tailoring our free ${resume.title} resume example and downloading a clean ATS PDF.`,
        steps: guide.howToCustomize.map((s) => ({ name: s.title, text: s.text })),
      })
    );
  }

  const jsonLd = buildSchemaGraph(schemaNodes);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 break-anywhere text-xs text-gray-500 sm:text-sm">
        <Link href="/" className="hover:text-blue-600">Home</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <Link href="/ats-friendly-resume-templates" className="hover:text-blue-600">Resume Templates</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-gray-700">{resume.title}</span>
      </nav>

      {/* Hero Heading */}
      <div className="mb-8 text-center sm:mb-10">
        <span className="mb-3 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700 ring-1 ring-blue-100">
          Free ATS Template &amp; Writing Guide
        </span>
        <h1 className="mb-3 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Free ATS-Friendly <span className="text-blue-600">{resume.title}</span> Resume Template
        </h1>
        <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
          {guide?.h1Subtitle ||
            `No sign-up required. Preview the live ${resume.title} sample below, edit it in your browser, and download a clean PDF instantly.`}
        </p>
      </div>

      {/* AUTOMATIC LIVE DEMO RESUME ABOVE THE BUILDER BUTTON */}
      <TemplateDemoPreview
        roleId={resume.id}
        roleTitle={resume.title}
        initialData={resume.data as ResumeData}
      />

      {/* PRIMARY CTA DIRECTLY BELOW THE DEMO PREVIEW */}
      <div className="mb-12 rounded-2xl border border-blue-200 bg-white p-5 text-center shadow-sm sm:p-8">
        <p className="text-lg font-extrabold text-gray-900 sm:text-xl">
          Like this {resume.title} layout? Make it yours in 5 minutes.
        </p>
        <p className="mx-auto mt-1.5 max-w-xl text-sm text-gray-600">
          Opens pre-loaded with every section and bullet shown above so you never have to stare at a blank page.
        </p>
        <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={`/free-resume-builder?template=${resume.id}`}
            className="inline-block w-full rounded-xl bg-blue-600 px-8 py-3.5 text-base font-bold text-white shadow-md transition hover:bg-blue-700 sm:w-auto sm:text-lg"
          >
            Edit This Template in the Builder
          </Link>
          <Link
            href="/roast-my-resume"
            className="inline-block w-full rounded-xl border border-gray-300 bg-white px-6 py-3.5 text-sm font-bold text-gray-700 transition hover:bg-gray-50 sm:w-auto"
          >
            Roast Your Current Resume First
          </Link>
        </div>
        <p className="mt-3 text-xs text-gray-500">
          100% Free &bull; Zero Sign-Up &bull; Watermark-Free PDF &bull; Runs Locally in Your Browser
        </p>
      </div>

      {/* HUMAN-WRITTEN ROLE GUIDE & SEO CONTENT */}
      {guide && (
        <div className="space-y-12">
          {/* 1. Recruiter Reality Check */}
          <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="mb-3 text-xl font-bold text-gray-900 sm:text-2xl">
              What {resume.title} hiring managers actually look for in 6 seconds
            </h2>
            <p className="leading-relaxed text-gray-700">{guide.recruiterReality}</p>

            <h3 className="mb-3 mt-6 text-base font-bold text-gray-900">
              High-value ATS keywords for {resume.title} roles
            </h3>
            <div className="flex flex-wrap gap-2">
              {resume.keywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700"
                >
                  {kw}
                </span>
              ))}
            </div>
          </section>

          {/* 2. What to Put in Your Resume */}
          <section>
            <h2 className="mb-5 text-xl font-bold text-gray-900 sm:text-2xl">
              4 things to put in your {resume.title} resume (and why they work)
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {guide.whatToInclude.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <h3 className="mb-1.5 text-base font-bold text-gray-900">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Real Bullet Upgrades */}
          <section>
            <h2 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">
              {resume.title} bullet point examples: weak vs. strong
            </h2>
            <p className="mb-5 text-sm text-gray-600">
              Compare how a small wording change turns a forgettable chore into proof you did the job well.
            </p>
            <div className="space-y-4">
              {guide.bulletUpgrades.map((ex, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
                >
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-red-100 bg-red-50/70 p-4">
                      <p className="mb-1 text-xs font-bold uppercase tracking-wide text-red-700">
                        Skip this (too vague)
                      </p>
                      <p className="text-sm text-gray-800">&ldquo;{ex.weak}&rdquo;</p>
                    </div>
                    <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-4">
                      <p className="mb-1 text-xs font-bold uppercase tracking-wide text-emerald-800">
                        Write this instead
                      </p>
                      <p className="text-sm font-medium text-gray-900">&ldquo;{ex.strong}&rdquo;</p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs font-medium text-gray-600">
                    <strong className="text-gray-800">Why it works:</strong> {ex.why}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Common Mistakes + 10-Minute Customization Guide */}
          <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-6">
              <h2 className="mb-4 text-lg font-bold text-gray-900 sm:text-xl">
                Mistakes that get {resume.title} resumes skipped
              </h2>
              <ul className="space-y-3 text-sm leading-relaxed text-gray-700">
                {guide.commonMistakes.map((mistake) => (
                  <li key={mistake} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                    <span>{mistake}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-bold text-gray-900 sm:text-xl">
                How to customize this template in 10 minutes
              </h2>
              <ol className="space-y-3.5 text-sm leading-relaxed text-gray-700">
                {guide.howToCustomize.map((step, idx) => (
                  <li key={step.title} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="font-bold text-gray-900">{step.title}</p>
                      <p className="text-gray-600">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </div>
      )}

      {/* Cross-tool Strip */}
      <div className="my-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6">
          <h2 className="mb-2 text-lg font-bold text-gray-900">Check your ATS keyword match</h2>
          <p className="mb-4 text-sm leading-relaxed text-gray-600">
            Paste your finished {resume.title} resume beside the job ad to see which exact skills are missing before you apply.
          </p>
          <Link href="/free-ats-scanner" className="text-sm font-bold text-blue-600 hover:text-blue-700">
            Open the free ATS resume checker &rarr;
          </Link>
        </div>
        <div className="rounded-2xl border border-orange-100 bg-orange-50/60 p-6">
          <h2 className="mb-2 text-lg font-bold text-gray-900">Want an honest second opinion?</h2>
          <p className="mb-4 text-sm leading-relaxed text-gray-600">
            Run your draft through our Resume Roast tool to catch passive phrasing, weak bullets, and empty buzzwords.
          </p>
          <Link href="/roast-my-resume" className="text-sm font-bold text-orange-700 hover:text-orange-800">
            Roast my resume free &rarr;
          </Link>
        </div>
      </div>

      {/* Related Role Templates */}
      {relatedTemplates.length > 0 && (
        <section className="mb-12">
          <h2 className="mb-4 text-xl font-bold text-gray-900">
            Related ATS resume templates
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {relatedTemplates.map((rel) => (
              <Link
                key={rel.id}
                href={`/ats-friendly-resume-templates/${rel.id}`}
                className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-blue-500 hover:shadow-md"
              >
                <h3 className="mb-1.5 text-base font-bold text-gray-900 group-hover:text-blue-600">
                  {rel.title} Template
                </h3>
                <p className="mb-3 text-xs leading-relaxed text-gray-600">{rel.description}</p>
                <span className="text-xs font-bold text-blue-600">
                  Preview demo &rarr;
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="mb-12">
        <h2 className="mb-6 text-center text-2xl font-bold text-gray-900">
          {resume.title} resume template FAQs
        </h2>
        <FaqAccordion items={faqs} />
      </section>

      <AdSlot height="120px" className="rounded-xl" />
    </div>
  );
}
