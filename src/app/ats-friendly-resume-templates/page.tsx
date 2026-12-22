import Link from 'next/link';
import type { Metadata } from 'next';
import { sampleResumes } from '@/data/sampleResumes';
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
  title: { absolute: 'ATS-Friendly Resume Templates | Free Modern CV Formats' },
  description:
    'Download ATS-friendly resume templates free. Modern resume templates, simple CV formats, and resume layouts for freshers. Edit online, no sign-up needed.',
  alternates: { canonical: 'https://www.resumer.cv/ats-friendly-resume-templates' },
  openGraph: {
    title: 'ATS-Friendly Resume Templates | Free Modern CV Formats',
    description:
      'Download ATS-friendly resume templates free. Modern resume templates, simple CV formats, and resume layouts for freshers.',
    url: 'https://www.resumer.cv/ats-friendly-resume-templates',
    siteName: 'Resumer.cv',
    type: 'website',
    images: [
      {
        url: 'https://www.resumer.cv/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Resumer.cv ATS-friendly resume templates',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ATS-Friendly Resume Templates | Free Modern CV Formats',
    description:
      'Download ATS-friendly resume templates free. Modern resume templates, simple CV formats, and resume layouts for freshers.',
    images: ['https://www.resumer.cv/opengraph-image'],
  },
};

const BENEFITS = [
  {
    icon: '✅',
    title: 'ATS-Tested Layouts',
    copy: 'Single-column structures and standard headings that Applicant Tracking Systems read cleanly.',
  },
  {
    icon: '🖨️',
    title: 'Free PDF Downloads',
    copy: 'Every template exports to a crisp PDF with no watermark and no download fee.',
  },
  {
    icon: '🎓',
    title: 'Freshers Included',
    copy: 'Dedicated resume formats for freshers that lead with education, projects, and internships.',
  },
  {
    icon: '✏️',
    title: 'Fully Editable',
    copy: 'Open any template in the builder and change every line, section, and colour for free.',
  },
];

const STEPS = [
  {
    title: 'Pick a role template',
    copy: 'Choose the template closest to your target job. Each one ships with relevant keywords and section ordering.',
  },
  {
    title: 'Open it in the builder',
    copy: 'Every template loads into the free builder pre-filled, so you are editing a real resume instead of a blank page.',
  },
  {
    title: 'Rewrite it for you',
    copy: 'Swap in your own experience, skills, and results. Keep the structure, make the content yours.',
  },
  {
    title: 'Download and apply',
    copy: 'Export a clean PDF and send it off. Optionally run it through the ATS scanner first to check your score.',
  },
];

const FAQS = [
  {
    question: 'Are these resume templates really ATS-friendly?',
    answer:
      'Yes. Each template uses a single-column layout, standard section headings, readable fonts, and no text boxes or tables, so Applicant Tracking Systems parse the content correctly.',
  },
  {
    question: 'Are the templates free to download?',
    answer:
      'Completely free. There is no watermark, no premium template lock, and no sign-up. You can download as many modern resume templates as you need at no cost.',
  },
  {
    question: 'Which template is best for freshers?',
    answer:
      'Start with the Fresh Graduate template. It is built to lead with education, projects, and internships, which is the right structure when you have limited work experience.',
  },
  {
    question: 'Can I edit a template before downloading?',
    answer:
      'Yes. Every template opens directly in the free resume builder, where you can change the wording, reorder sections, and edit your details before exporting a PDF.',
  },
  {
    question: 'Should I use one page or two?',
    answer:
      'Use one page if you have less than about ten years of experience. Two pages is acceptable for senior roles, but only if the second page is full of relevant, recent achievements.',
  },
  {
    question: 'Do these templates work for any industry?',
    answer:
      'The structure works across industries because it is clean and parse-friendly. We also provide role-specific formats for tech, healthcare, finance, marketing, design, education, and more.',
  },
];

export default function AtsFriendlyTemplatesPage() {
  const jsonLd = buildSchemaGraph([
    webApplicationSchema({
      name: 'ATS-Friendly Resume Templates — Resumer.cv',
      description:
        'A free library of ATS-friendly resume templates, including modern resume templates, simple CV formats, and layouts for freshers.',
      path: '/ats-friendly-resume-templates',
    }),
    howToSchema({
      name: 'How to use a free ATS-friendly resume template',
      description:
        'Pick a template, open it in the builder, rewrite it for your experience, and download a clean PDF.',
      steps: STEPS.map((step) => ({ name: step.title, text: step.copy })),
    }),
    faqPageSchema(FAQS),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'ATS-Friendly Resume Templates', path: '/ats-friendly-resume-templates' },
    ]),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ABOVE THE FOLD — template browser first */}
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 pb-8 pt-8 sm:pt-12">
          <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
            <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              ATS-Friendly Resume Templates: Free Modern CV Formats
            </h1>
            <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
              Choose a professional template built to pass Applicant Tracking Systems. Edit it online
              for free, then download a clean PDF with no sign-up and no watermark.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {sampleResumes.map((resume) => (
              <Link
                key={resume.id}
                href={`/ats-friendly-resume-templates/${resume.id}`}
                className="group block h-full min-w-0"
              >
                <div className="flex h-full min-w-0 flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-blue-500 hover:shadow-md sm:p-7">
                  <div>
                    <h2 className="mb-3 text-lg font-bold text-gray-900 group-hover:text-blue-600 sm:text-xl">
                      {resume.title} Resume Template
                    </h2>
                    <p className="mb-5 break-anywhere leading-relaxed text-gray-600">{resume.description}</p>
                    <div className="mb-5 flex flex-wrap gap-2">
                      {resume.keywords.slice(0, 3).map((kw) => (
                        <span key={kw} className="max-w-full break-anywhere rounded bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600">
                          {kw}
                        </span>
                      ))}
                      {resume.keywords.length > 3 && (
                        <span className="py-1 text-xs text-gray-400">+{resume.keywords.length - 3} more</span>
                      )}
                    </div>
                  </div>
                  <span className="flex items-center gap-2 font-bold text-blue-600">
                    Use this template
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SEO CONTENT BELOW THE TOOL */}
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:space-y-20 sm:py-20">
        <section>
          <SectionHeading
            eyebrow="How it works"
            title="How to use a free resume template"
            intro="Four steps from picking a format to downloading a resume that is ready to submit."
          />
          <div className="mt-8 sm:mt-12">
            <HowItWorks steps={STEPS} />
          </div>
        </section>

        <section>
          <SectionHeading
            eyebrow="Why these formats"
            title="Key benefits of our resume templates"
            intro="Formats designed for real hiring pipelines, not just good looks."
          />
          <div className="mt-8 sm:mt-12">
            <BenefitGrid benefits={BENEFITS} />
          </div>
        </section>

        <section className="mx-auto max-w-3xl space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">
            What makes a resume template ATS-friendly
          </h2>
          <p className="leading-relaxed text-gray-600">
            ATS-friendly does not mean boring. It means predictable. Applicant Tracking Systems read
            resumes by scanning for standard headings, then pulling the text underneath them into a
            database. Templates that use tables, text boxes, icons, and multiple columns confuse that
            process. Content shifts into the wrong fields or disappears entirely. Every template in
            our library sticks to a clean single column with clear headings for Work Experience,
            Education, and Skills, so the parser reads your history the way you wrote it.
          </p>
          <p className="leading-relaxed text-gray-600">
            That same structure helps recruiters. When a hiring manager has thirty seconds to skim
            your page, a clean hierarchy and plain language beat decorative flourishes every time.
            Our modern resume templates keep the design understated and let your achievements carry
            the page. If you would rather start from a blank page, the{' '}
            <Link
              href="/free-resume-builder"
              className="font-semibold text-blue-600 underline decoration-blue-200 underline-offset-2 hover:text-blue-700"
            >
              free resume builder
            </Link>{' '}
            gives you the same clean structure with total control.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">
            Choosing the right resume format for freshers and pros
          </h2>
          <p className="leading-relaxed text-gray-600">
            If you are early in your career, a fresher-focused resume format puts education,
            coursework, projects, and internships above work history, because that is what you have
            to show. Experienced candidates should lead with a short summary and recent roles, then
            push older jobs lower. Across both, keep one column, one font family, and consistent
            spacing. Once your resume is drafted, run it through the{' '}
            <Link
              href="/free-ats-scanner"
              className="font-semibold text-blue-600 underline decoration-blue-200 underline-offset-2 hover:text-blue-700"
            >
              free ATS resume checker
            </Link>{' '}
            to confirm the keywords and formatting score well before you apply.
          </p>

          <h3 className="text-xl font-bold text-gray-900">
            Simple CV templates that still look modern
          </h3>
          <p className="leading-relaxed text-gray-600">
            Simple does not mean outdated. A strong simple CV template uses generous white space,
            bold section headings, and a restrained accent colour to look current while staying
            readable. Every template here is fully editable in the builder, so you can adjust the
            accent colour, tighten spacing, and tailor the summary to the specific role you want.
          </p>
        </section>

        <TopicClusterLinks
          title="Build, roast, and scan your resume"
          links={[
            {
              href: '/free-resume-builder',
              label: 'Free Resume Builder',
              copy: 'Edit any template or start blank, then download a watermark-free PDF instantly.',
            },
            {
              href: '/free-ats-scanner',
              label: 'Free ATS Resume Checker',
              copy: 'Score your finished resume for keyword match and formatting before you apply.',
            },
            {
              href: '/roast-my-resume',
              label: 'Free Resume Roast',
              copy: 'Get a candid 6-second recruiter audit, catch clichés, and upgrade weak bullets.',
            },
          ]}
        />

        <section>
          <SectionHeading
            eyebrow="People also ask"
            title="Resume template FAQs"
            intro="What job seekers ask most about choosing and using free resume templates."
          />
          <div className="mt-8 sm:mt-12">
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <TrustStrip
          points={[
            {
              title: 'Privacy first',
              copy: 'Your resume data is processed securely in your browser and never stored or sold.',
            },
            {
              title: 'Built on hiring standards',
              copy: 'Every format follows the single-column structure real ATS platforms parse reliably.',
            },
            {
              title: 'Always free',
              copy: 'No locked templates, no watermark, and no sign-up. Every format is open to everyone.',
            },
          ]}
        />
      </div>
    </>
  );
}