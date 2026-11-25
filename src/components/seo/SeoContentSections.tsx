import Link from 'next/link';
import React from 'react';

/* ------------------------------------------------------------------ */
/* Section heading                                                     */
/* ------------------------------------------------------------------ */
export function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && (
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-blue-600">{eyebrow}</p>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">{intro}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Benefits grid                                                       */
/* ------------------------------------------------------------------ */
export type Benefit = { icon: string; title: string; copy: string };

export function BenefitGrid({ benefits }: { benefits: Benefit[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      {benefits.map((benefit) => (
        <div
          key={benefit.title}
          className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
        >
          <div className="mb-3 text-2xl" aria-hidden="true">
            {benefit.icon}
          </div>
          <h3 className="mb-2 text-base font-bold text-gray-900">{benefit.title}</h3>
          <p className="text-sm leading-relaxed text-gray-600">{benefit.copy}</p>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* How It Works steps                                                  */
/* ------------------------------------------------------------------ */
export type Step = { title: string; copy: string };

export function HowItWorks({ steps }: { steps: Step[] }) {
  return (
    <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.title} className="relative rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <span className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
            {index + 1}
          </span>
          <h3 className="mb-2 text-base font-bold text-gray-900">{step.title}</h3>
          <p className="text-sm leading-relaxed text-gray-600">{step.copy}</p>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ accordion (native details, fully crawlable)                     */
/* ------------------------------------------------------------------ */
export type FaqItem = { question: string; answer: string };

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white">
      {items.map((item) => (
        <details key={item.question} className="group px-4 py-4 open:bg-gray-50/60 sm:px-6 sm:py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
            <h3 className="break-anywhere text-sm font-bold text-gray-900 sm:text-base">{item.question}</h3>
            <span className="shrink-0 text-gray-400 transition-transform group-open:rotate-45" aria-hidden="true">
              +
            </span>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Contextual internal-link cluster card                               */
/* ------------------------------------------------------------------ */
export function TopicClusterLinks({
  title = 'Keep improving your application',
  links,
}: {
  title?: string;
  links: { href: string; label: string; copy: string }[];
}) {
  return (
    <div className="mx-auto max-w-5xl">
      <h2 className="mb-6 text-center text-2xl font-bold text-gray-900">{title}</h2>
      <div className={`grid grid-cols-1 gap-6 ${links.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="group rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:border-blue-500 hover:shadow-md"
          >
            <h3 className="mb-2 text-lg font-bold text-gray-900 group-hover:text-blue-600">{link.label}</h3>
            <p className="text-sm leading-relaxed text-gray-600">{link.copy}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-600">
              Open tool <span aria-hidden="true">&rarr;</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* E-E-A-T trust strip                                                 */
/* ------------------------------------------------------------------ */
export function TrustStrip({ points }: { points: { title: string; copy: string }[] }) {
  return (
    <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 px-4 py-6 sm:px-6 sm:py-8">
      <h2 className="mb-6 text-center text-lg font-bold text-gray-900 sm:text-xl">
        Built on modern hiring & ATS standards
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {points.map((point) => (
          <div key={point.title}>
            <h3 className="mb-1 text-sm font-bold text-emerald-800">{point.title}</h3>
            <p className="text-sm leading-relaxed text-gray-600">{point.copy}</p>
          </div>
        ))}
      </div>
    </div>
  );
}