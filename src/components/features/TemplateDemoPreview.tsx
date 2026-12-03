'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Copy, Check, FileCheck2, Palette } from 'lucide-react';
import ResumePreview from '@/components/builder/ResumePreview';
import type { ResumeData } from '@/data/demoResume';

const ACCENT_COLORS = [
  { label: 'Classic Black', value: '#000000' },
  { label: 'Navy Blue', value: '#1E3A8A' },
  { label: 'Slate Gray', value: '#334155' },
  { label: 'Forest Green', value: '#065F46' },
  { label: 'Burgundy', value: '#7F1D1D' },
];

function resumeToPlainText(data: ResumeData): string {
  const lines: string[] = [
    data.basics.name,
    [data.basics.email, data.basics.phone, data.basics.location, data.basics.website]
      .filter(Boolean)
      .join(' | '),
    '',
  ];

  if (data.basics.objective) {
    lines.push('PROFESSIONAL SUMMARY', data.basics.objective, '');
  }

  if (data.experience.length > 0) {
    lines.push('WORK EXPERIENCE');
    for (const exp of data.experience) {
      lines.push(`${exp.company} — ${exp.position} (${exp.date})`);
      if (exp.description) lines.push(exp.description);
      lines.push('');
    }
  }

  if (data.skills.length > 0) {
    lines.push('SKILLS', data.skills.join(', '), '');
  }

  if (data.education.length > 0) {
    lines.push('EDUCATION');
    for (const edu of data.education) {
      lines.push(
        `${edu.school} — ${edu.degree} (${edu.date})${edu.gpa ? ` | GPA: ${edu.gpa}` : ''}`
      );
    }
  }

  return lines.join('\n').trim();
}

export default function TemplateDemoPreview({
  roleId,
  roleTitle,
  initialData,
}: {
  roleId: string;
  roleTitle: string;
  initialData: ResumeData;
}) {
  const [accentColor, setAccentColor] = useState(initialData.settings?.color || '#000000');
  const [copied, setCopied] = useState(false);

  const previewData = useMemo(
    () => ({
      ...initialData,
      settings: { ...initialData.settings, color: accentColor },
    }),
    [initialData, accentColor]
  );

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(resumeToPlainText(previewData));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  return (
    <div className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
      {/* Preview control bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <FileCheck2 size={18} className="shrink-0 text-emerald-600" aria-hidden="true" />
          <span className="text-sm font-bold text-slate-900">
            Live {roleTitle} Demo Resume
          </span>
          <span className="hidden rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200 sm:inline-block">
            ATS Single-Column
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Accent color picker */}
          <div className="flex items-center gap-1.5" aria-label="Preview accent color">
            <Palette size={14} className="text-slate-400" aria-hidden="true" />
            {ACCENT_COLORS.map((c) => (
              <button
                key={c.value}
                type="button"
                title={c.label}
                aria-label={`Set preview color to ${c.label}`}
                onClick={() => setAccentColor(c.value)}
                style={{ backgroundColor: c.value }}
                className={`h-5 w-5 rounded-full border transition-transform ${
                  accentColor === c.value
                    ? 'scale-110 ring-2 ring-blue-500 ring-offset-2'
                    : 'border-slate-300 hover:scale-105'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleCopyText}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
          >
            {copied ? (
              <>
                <Check size={13} className="text-emerald-600" />
                Copied Text
              </>
            ) : (
              <>
                <Copy size={13} />
                Copy Demo Text
              </>
            )}
          </button>

          <Link
            href={`/free-resume-builder?template=${roleId}`}
            className="hidden rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-blue-700 sm:inline-block"
          >
            Use Template
          </Link>
        </div>
      </div>

      {/* Automatic A4 Demo Resume Sheet */}
      <div className="bg-slate-100/90">
        <ResumePreview data={previewData} compact />
      </div>
    </div>
  );
}
