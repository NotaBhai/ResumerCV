import Link from 'next/link';
import React from 'react';
import { Mail, ShieldCheck, Download, Sparkles } from 'lucide-react';
import Logo from './Logo';

const popularTemplates = [
  { id: 'software-engineer', label: 'Software Engineer' },
  { id: 'data-analyst', label: 'Data Analyst' },
  { id: 'project-manager', label: 'Project Manager' },
  { id: 'registered-nurse', label: 'Registered Nurse' },
  { id: 'ui-ux-designer', label: 'UI/UX Designer' },
  { id: 'fresh-graduate', label: 'Fresh Graduate' },
];

const productLinks = [
  { href: '/free-resume-builder', label: 'Free Resume Builder' },
  { href: '/free-ats-scanner', label: 'ATS Resume Checker' },
  { href: '/ats-friendly-resume-templates', label: 'Resume Templates' },
  { href: '/free-resume-builder', label: 'No Watermark Resume Creator' },
];

const resourceLinks = [
  { href: '/#why-resumer', label: 'Why Resumer.cv?' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/ats-friendly-resume-templates', label: 'ATS-Friendly Formats' },
  { href: '/free-ats-scanner', label: 'Free ATS Scan' },
];

const highlights = [
  { icon: Download, title: 'Unlimited PDF downloads', copy: 'No credit card, no watermark, no sign-up.' },
  { icon: ShieldCheck, title: 'Private by design', copy: 'Your resume data stays in your browser.' },
  { icon: Sparkles, title: 'ATS-ready formats', copy: 'Clean, single-column layouts recruiters trust.' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer aria-label="Site Footer" className="mt-auto shrink-0 border-t border-gray-200 bg-white">
      {/* Value strip */}
      <div className="border-b border-gray-100 bg-slate-50/70">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-3 lg:px-12">
          {highlights.map(({ icon: Icon, title, copy }) => (
            <div key={title} className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-gray-900">{title}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-gray-500">{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:py-12 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-8 min-[420px]:grid-cols-2 md:grid-cols-12 md:gap-8">
          {/* Brand */}
          <div className="col-span-1 min-[420px]:col-span-2 md:col-span-4">
            <Logo size="lg" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-gray-600">
              Resumer.cv is a free, privacy-first resume builder and parser. Create an ATS-friendly,
              professional resume in your browser and download it as a PDF — no paywalls, ever.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-100">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              100% Free · No Sign-Up Required
            </div>

            <a
              href="mailto:hello@resumer.cv"
              className="mt-6 flex w-fit items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-blue-600"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              hello@resumer.cv
            </a>
          </div>

          {/* Product */}
          <nav aria-label="Product links" className="md:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-900">Product</h2>
            <ul className="mt-4 space-y-3">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-600 transition-colors hover:text-blue-600">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Resources */}
          <nav aria-label="Resource links" className="md:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-900">Resources</h2>
            <ul className="mt-4 space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-600 transition-colors hover:text-blue-600">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Popular templates */}
          <nav aria-label="Popular resume templates" className="col-span-1 min-[420px]:col-span-2 md:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-900">Popular Resume Templates</h2>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {popularTemplates.map((template) => (
                <li key={template.id}>
                  <Link
                    href={`/ats-friendly-resume-templates/${template.id}`}
                    className="text-sm text-gray-600 transition-colors hover:text-blue-600"
                  >
                    {template.label} Resume
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/ats-friendly-resume-templates"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
            >
              View all templates
              <span aria-hidden="true">→</span>
            </Link>
          </nav>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-100 bg-gray-50">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-center text-xs text-gray-500 sm:flex-row sm:text-left lg:px-12">
          <p className="text-center sm:text-left">
            &copy; {year} Resumer.cv — Free Resume Builder & ATS Parser. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              All systems normal
            </span>
            <Link href="/free-resume-builder" className="font-semibold text-gray-600 transition-colors hover:text-blue-600">
              Start building
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}