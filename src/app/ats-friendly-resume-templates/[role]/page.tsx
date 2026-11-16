import Link from 'next/link';
import type { Metadata } from 'next';
import { sampleResumes } from '@/data/sampleResumes';
import AdSlot from '@/components/ads/AdSlot';
import { FaqAccordion } from '@/components/seo/SeoContentSections';
import {
  buildSchemaGraph,
  faqPageSchema,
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

  const url = `https://resumer.cv/ats-friendly-resume-templates/${resume.id}`;
  const title = `${resume.title} Resume Template | Free ATS Format`;
  const description = `Free ${resume.title} resume template built to pass ATS. Edit online and download a clean PDF with no sign-up. Includes keywords: ${resume.keywords
    .slice(0, 4)
    .join(', ')}.`;

  return {
    title: { absolute: title },
    description,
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

  const faqs = [
    {
      question: `Is this ${resume.title} resume template ATS-friendly?`,
      answer: `Yes. This ${resume.title} template uses a single-column layout, standard section headings, and readable fonts so Applicant Tracking Systems parse it correctly.`,
    },
    {
      question: 'Do I need an account to download this template?',
      answer:
        'No. Resumer.cv is completely free with no sign-ups and no paywalls. Open the template in the builder and download a watermark-free PDF instantly.',
    },
    {
      question: `What keywords should a ${resume.title} resume include?`,
      answer: `Include the tools and skills most requested in ${resume.title} job posts. This template starts you with ${resume.keywords.join(
        ', '
      )}, and you should add any role-specific keywords from the job description you are targeting.`,
    },
  ];

  const jsonLd = buildSchemaGraph([
    webApplicationSchema({
      name: `${resume.title} Resume Template — Resumer.cv`,
      description: `A free, ATS-friendly ${resume.title} resume template editable online and downloadable as a clean PDF.`,
      path: `/ats-friendly-resume-templates/${resume.id}`,
    }),
    faqPageSchema(faqs),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'ATS-Friendly Resume Templates', path: '/ats-friendly-resume-templates' },
      { name: `${resume.title} Resume Template`, path: `/ats-friendly-resume-templates/${resume.id}` },
    ]),
  ]);

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 break-anywhere text-xs text-gray-500 sm:text-sm">
        <Link href="/" className="hover:text-blue-600">Home</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <Link href="/ats-friendly-resume-templates" className="hover:text-blue-600">Resume Templates</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-gray-700">{resume.title}</span>
      </nav>

      <div className="mb-8 text-center sm:mb-12">
        <h1 className="mb-4 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Free ATS-Friendly <span className="text-blue-600">{resume.title}</span> Resume Template
        </h1>
        <p className="mx-auto max-w-2xl text-base text-gray-600 sm:text-lg">
          No sign-up required. Edit this professional {resume.title} template directly in your browser
          and download a clean PDF instantly.
        </p>
      </div>

      <div className="mb-8 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:mb-12 sm:p-8">
        <h2 className="mb-6 border-b pb-3 text-xl font-bold text-gray-800 sm:text-2xl">
          Why this template works for {resume.title} roles
        </h2>
        <p className="mb-6 leading-relaxed text-gray-600">
          {resume.description} It uses standard section headers and clean typography to ensure maximum
          readability by both human recruiters and ATS software. The layout keeps your experience,
          education, and skills in a predictable order so nothing important is lost when the document
          is parsed.
        </p>

        <h3 className="mb-4 text-lg font-bold text-gray-800">Top ATS keywords to include</h3>
        <div className="mb-8 flex flex-wrap gap-2">
          {resume.keywords.map((kw) => (
            <span key={kw} className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
              {kw}
            </span>
          ))}
        </div>

        <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-center sm:p-6">
          <p className="mb-4 font-semibold text-gray-700">Ready to build your resume?</p>
          <Link
            href={`/free-resume-builder?template=${resume.id}`}
            className="inline-block w-full rounded-lg bg-blue-600 px-6 py-3 text-base font-bold text-white shadow-md transition hover:bg-blue-700 sm:w-auto sm:px-8 sm:text-lg"
          >
            Edit This Template in the Builder
          </Link>
          <p className="mt-3 text-xs text-gray-500">100% Free • No Sign-Up • Instant PDF</p>
        </div>
      </div>

      <div className="mb-12 rounded-xl border border-blue-100 bg-blue-50/60 p-6">
        <h2 className="mb-2 text-lg font-bold text-gray-900">Want to check your ATS score?</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">
          After you fill in this template, run your resume through our free ATS scanner to confirm
          keyword match and formatting before you apply.
        </p>
        <Link href="/free-ats-scanner" className="font-semibold text-blue-600 hover:text-blue-700">
          Open the free ATS resume checker &rarr;
        </Link>
      </div>

      <section className="mb-12">
        <h2 className="mb-6 text-center text-2xl font-bold text-gray-900">
          {resume.title} template FAQs
        </h2>
        <FaqAccordion items={faqs} />
      </section>

      <AdSlot height="120px" className="rounded-xl" />
    </div>
  );
}