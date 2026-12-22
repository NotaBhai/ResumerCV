'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  Flame,
  Upload,
  Loader2,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  Download,
  Sparkles,
  Clock,
  ShieldCheck,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Wand2,
} from 'lucide-react';
import { extractTextFromPdf } from '@/lib/pdf-parser';
import {
  roastResume,
  RoastHeat,
  RoastReport,
  SAMPLE_BAD_RESUME,
  SAMPLE_GOOD_RESUME,
} from '@/lib/resume-roaster';

const HEAT_OPTIONS: {
  id: RoastHeat;
  label: string;
  emoji: string;
  desc: string;
  activeClass: string;
}[] = [
  {
    id: 'mild',
    label: 'Mild',
    emoji: '☕',
    desc: 'Supportive Coach',
    activeClass: 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-1 ring-emerald-500',
  },
  {
    id: 'medium',
    label: 'Medium',
    emoji: '🎯',
    desc: 'Tough Recruiter',
    activeClass: 'border-amber-500 bg-amber-50 text-amber-900 ring-1 ring-amber-500',
  },
  {
    id: 'savage',
    label: 'Savage',
    emoji: '🔥',
    desc: 'No-Filter Roast',
    activeClass: 'border-red-500 bg-red-50 text-red-900 ring-1 ring-red-500',
  },
];

type ResultTab = 'overview' | 'bullets' | 'sections';

export default function ResumeRoastTool() {
  const [resumeText, setResumeText] = useState('');
  const [jdText, setJdText] = useState('');
  const [showJd, setShowJd] = useState(false);
  const [heat, setHeat] = useState<RoastHeat>('savage');
  const [report, setReport] = useState<RoastReport | null>(null);
  const [activeTab, setActiveTab] = useState<ResultTab>('overview');
  const [isParsing, setIsParsing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadMsg, setUploadMsg] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const runRoast = (textOverride?: string, heatOverride?: RoastHeat) => {
    const targetText = typeof textOverride === 'string' ? textOverride : resumeText;
    const targetHeat = heatOverride ?? heat;
    if (!targetText.trim()) return;

    const result = roastResume(targetText, targetHeat, jdText);
    setReport(result);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

  const handleHeatChange = (newHeat: RoastHeat) => {
    setHeat(newHeat);
    if (report && resumeText.trim()) {
      setReport(roastResume(resumeText, newHeat, jdText));
    }
  };

  const handleFile = async (file: File) => {
    if (!file) return;
    const name = file.name.toLowerCase();
    const isPdf = file.type === 'application/pdf' || name.endsWith('.pdf');
    const isText = file.type.startsWith('text/') || name.endsWith('.txt') || name.endsWith('.md');

    if (!isPdf && !isText) {
      setUploadMsg('Please upload a PDF or TXT resume file, or paste your text below.');
      return;
    }

    setIsParsing(true);
    setUploadMsg(null);
    try {
      if (isText) {
        const text = await file.text();
        setResumeText(text);
        setUploadMsg(`Loaded ${file.name}. Roasting now…`);
        runRoast(text);
      } else {
        const { text, hasText } = await extractTextFromPdf(file);
        if (!hasText) {
          setUploadMsg(
            'No selectable text found in that PDF (it may be a scanned image). Paste your resume text instead.'
          );
        } else {
          setResumeText(text);
          setUploadMsg(`Extracted text from ${file.name} locally in your browser.`);
          runRoast(text);
        }
      }
    } catch (err) {
      console.error(err);
      setUploadMsg('Could not read that file. Try another PDF or paste your resume text.');
    } finally {
      setIsParsing(false);
    }
  };

  const loadSample = (sample: string, label: string) => {
    setResumeText(sample);
    setUploadMsg(`Loaded ${label}.`);
    runRoast(sample);
  };

  const copyText = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // Clipboard API may be blocked in restricted contexts
    }
  };

  const copySummaryShare = () => {
    if (!report) return;
    const summary = [
      `🔥 My Resume Roast Score: ${report.overallScore}/100 (Grade: ${report.grade})`,
      `Verdict: "${report.verdictTitle}"`,
      `6-Second Recruiter Test: ${report.sixSecondTest.decision}`,
      `Quantified Bullets: ${report.sixSecondTest.quantifiedBulletPct}% | Buzzwords Found: ${report.buzzwords.length}`,
      `Roast your resume free (no sign-up): https://www.resumer.cv/roast-my-resume`,
    ].join('\n');
    copyText(summary, 'share-summary');
  };

  const downloadRoastCard = () => {
    if (!report || typeof document === 'undefined') return;
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 640;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, 1080, 640);
    grad.addColorStop(0, '#0f172a');
    grad.addColorStop(1, '#1e293b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 640);

    // Subtle accent border
    ctx.strokeStyle =
      report.overallScore >= 72 ? '#10b981' : report.overallScore >= 45 ? '#f59e0b' : '#ef4444';
    ctx.lineWidth = 8;
    ctx.strokeRect(24, 24, 1032, 592);

    // Header brand
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 22px system-ui, -apple-system, sans-serif';
    ctx.fillText('RESUMER.CV  ·  PRIVACY-SAFE RESUME ROAST CARD', 64, 82);

    // Score circle/box
    ctx.fillStyle =
      report.overallScore >= 72 ? '#10b981' : report.overallScore >= 45 ? '#f59e0b' : '#ef4444';
    ctx.font = 'bold 116px system-ui, -apple-system, sans-serif';
    ctx.fillText(`${report.overallScore}`, 64, 230);

    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 40px system-ui, -apple-system, sans-serif';
    ctx.fillText('/100', 225, 230);

    // Grade pill
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(345, 162, 140, 64);
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.strokeRect(345, 162, 140, 64);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 30px system-ui, -apple-system, sans-serif';
    ctx.fillText(`Grade ${report.grade}`, 366, 204);

    // Verdict Title
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 40px system-ui, -apple-system, sans-serif';
    ctx.fillText(report.verdictTitle.slice(0, 42), 64, 305);

    // Monologue (wrapped)
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '24px system-ui, -apple-system, sans-serif';
    const words = report.roastMonologue.split(' ');
    let line = '';
    let y = 365;
    for (const word of words) {
      const test = line + word + ' ';
      if (ctx.measureText(test).width > 940) {
        ctx.fillText(line.trim(), 64, y);
        line = word + ' ';
        y += 36;
        if (y > 490) break;
      } else {
        line = test;
      }
    }
    if (y <= 490 && line.trim()) ctx.fillText(line.trim(), 64, y);

    // Footer stats
    ctx.fillStyle = '#020617';
    ctx.fillRect(28, 520, 1024, 92);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 22px system-ui, -apple-system, sans-serif';
    ctx.fillText(
      `6-Sec Decision: ${report.sixSecondTest.decision}   |   Metrics: ${report.sixSecondTest.quantifiedBulletPct}%   |   Clichés: ${report.buzzwords.length}`,
      64,
      574
    );

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `resumer-cv-roast-${report.overallScore}.png`;
    a.click();
  };

  const scoreColor =
    !report
      ? 'text-slate-800'
      : report.overallScore >= 72
      ? 'text-emerald-600'
      : report.overallScore >= 45
      ? 'text-amber-600'
      : 'text-red-600';

  const scoreRingBg =
    !report
      ? 'border-slate-200 bg-slate-50'
      : report.overallScore >= 72
      ? 'border-emerald-200 bg-emerald-50/70'
      : report.overallScore >= 45
      ? 'border-amber-200 bg-amber-50/70'
      : 'border-red-200 bg-red-50/70';

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
      {/* LEFT: Input & Controls */}
      <div className="min-w-0 space-y-5 lg:col-span-5">
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          {/* Heat selector */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-bold text-slate-800">1. Choose Roast Heat Level</span>
              <span className="text-xs font-medium text-slate-500">Switches tone live</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {HEAT_OPTIONS.map((opt) => {
                const active = heat === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleHeatChange(opt.id)}
                    className={`rounded-xl border px-2.5 py-2.5 text-left transition-all ${
                      active
                        ? opt.activeClass
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-sm font-bold">
                      <span aria-hidden="true">{opt.emoji}</span>
                      <span>{opt.label}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] opacity-80">{opt.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Drag-and-drop PDF/TXT uploader */}
          <div>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold text-slate-800">2. Upload PDF / TXT or Paste Resume</span>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => loadSample(SAMPLE_BAD_RESUME, 'Flawed Resume Sample')}
                  className="font-semibold text-red-600 underline decoration-red-200 underline-offset-2 hover:text-red-700"
                >
                  Try Bad Sample
                </button>
                <span className="text-slate-300">|</span>
                <button
                  type="button"
                  onClick={() => loadSample(SAMPLE_GOOD_RESUME, 'Strong Resume Sample')}
                  className="font-semibold text-blue-600 underline decoration-blue-200 underline-offset-2 hover:text-blue-700"
                >
                  Try Strong Sample
                </button>
              </div>
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                const f = e.dataTransfer.files?.[0];
                if (f) handleFile(f);
              }}
              onClick={() => !isParsing && fileInputRef.current?.click()}
              className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed px-3 py-4 text-center text-sm transition-colors ${
                isDragging
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-slate-300 bg-slate-50 hover:border-blue-500 hover:bg-blue-50/40'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf,.pdf,.txt,.md,text/plain"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleFile(f);
                  e.target.value = '';
                }}
              />
              {isParsing ? (
                <div className="flex items-center gap-2 font-semibold text-slate-700">
                  <Loader2 size={18} className="animate-spin text-blue-600" />
                  <span>Extracting resume text locally…</span>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2 font-semibold text-slate-700">
                    <Upload size={17} className="text-blue-600" />
                    <span>
                      Drop PDF / TXT here or <span className="text-blue-600 underline">browse</span>
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">Zero upload — parsed 100% inside your browser</p>
                </>
              )}
            </div>

            {uploadMsg && (
              <p className="mt-2 flex items-start gap-1.5 text-xs text-slate-600">
                <AlertTriangle size={14} className="mt-0.5 shrink-0 text-amber-500" />
                <span>{uploadMsg}</span>
              </p>
            )}
          </div>

          {/* Resume textarea */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="roast-resume-input" className="text-xs font-bold uppercase tracking-wide text-slate-600">
                Resume Text
              </label>
              {resumeText && (
                <button
                  type="button"
                  onClick={() => {
                    setResumeText('');
                    setReport(null);
                    setUploadMsg(null);
                  }}
                  className="text-xs font-medium text-slate-500 hover:text-slate-800"
                >
                  Clear
                </button>
              )}
            </div>
            <textarea
              id="roast-resume-input"
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your full resume text here (Summary, Experience bullets, Skills, Education) — or click 'Try Bad Sample' above..."
              className="h-56 w-full rounded-xl border border-slate-300 p-3 font-mono text-xs leading-relaxed text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:h-64"
            />
          </div>

          {/* Optional Target Role / JD toggle */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
            <button
              type="button"
              onClick={() => setShowJd((s) => !s)}
              className="flex w-full items-center justify-between text-left text-xs font-bold text-slate-700"
            >
              <span>+ Add Target Job Description (Optional ATS Keyword Roast)</span>
              {showJd ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            {showJd && (
              <textarea
                id="roast-jd-input"
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                placeholder="Paste the job posting you want to beat so we can roast missing keywords..."
                className="mt-2.5 h-28 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            )}
          </div>

          <button
            type="button"
            onClick={() => runRoast()}
            disabled={!resumeText.trim()}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 px-6 py-4 text-base font-extrabold text-white shadow-md transition-all hover:from-red-700 hover:to-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Flame size={20} aria-hidden="true" />
            <span>Roast My Resume</span>
          </button>

          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
            <ShieldCheck size={14} className="text-emerald-600" />
            100% Free · No Sign-Up · Never Leaves Your Browser
          </p>
        </div>
      </div>

      {/* RIGHT: Roast Report Dashboard */}
      <div ref={resultsRef} className="min-w-0 space-y-5 lg:col-span-7">
        {report ? (
          <div className="space-y-5">
            {/* Hero Verdict Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border-2 ${scoreRingBg}`}
                  >
                    <span className={`text-3xl font-black leading-none ${scoreColor}`}>
                      {report.overallScore}
                    </span>
                    <span className="mt-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Grade {report.grade}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          report.sixSecondTest.decision === 'Instant Pass'
                            ? 'bg-emerald-100 text-emerald-800'
                            : report.sixSecondTest.decision === 'Maybe Pile'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        <Clock size={12} />
                        {report.sixSecondTest.decision}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {report.heat} mode
                      </span>
                    </div>
                    <h2 className="mt-1.5 text-xl font-extrabold text-slate-900 sm:text-2xl">
                      {report.verdictTitle}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">{report.verdictSubtitle}</p>
                  </div>
                </div>
              </div>

              {/* Roast Monologue */}
              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-900 p-4 text-sm leading-relaxed text-slate-100">
                <p className="mb-1 text-[11px] font-bold uppercase tracking-widest text-orange-400">
                  Recruiter Reality Check
                </p>
                <p>{report.roastMonologue}</p>
              </div>

              {/* 6-second metrics strip */}
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-[11px] font-semibold uppercase text-slate-500">Word Count</p>
                  <p className="mt-0.5 text-lg font-extrabold text-slate-900">
                    {report.sixSecondTest.wordCount}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-[11px] font-semibold uppercase text-slate-500">Quantified Bullets</p>
                  <p className="mt-0.5 text-lg font-extrabold text-slate-900">
                    {report.sixSecondTest.quantifiedBulletPct}%
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-[11px] font-semibold uppercase text-slate-500">Clichés Found</p>
                  <p className="mt-0.5 text-lg font-extrabold text-slate-900">
                    {report.buzzwords.length}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 p-3">
                  <p className="text-[11px] font-semibold uppercase text-slate-500">Read Time</p>
                  <p className="mt-0.5 text-lg font-extrabold text-slate-900">
                    ~{report.sixSecondTest.readTimeSeconds}s
                  </p>
                </div>
              </div>

              {/* Share & Fix actions */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={copySummaryShare}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-50"
                >
                  {copiedId === 'share-summary' ? (
                    <>
                      <Check size={14} className="text-emerald-600" />
                      Copied Roast!
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      Copy Roast Summary
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={downloadRoastCard}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-50"
                >
                  <Download size={14} />
                  Download Roast Card (PNG)
                </button>
                <Link
                  href="/free-resume-builder"
                  className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-blue-700"
                >
                  Fix in Free Resume Builder
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* Sub-navigation tabs */}
            <div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm">
              {[
                { id: 'overview' as const, label: 'Scorecard & Quick Wins' },
                {
                  id: 'bullets' as const,
                  label: `Bullet Rewriter (${report.bulletRoasts.length})`,
                },
                {
                  id: 'sections' as const,
                  label: `Buzzwords (${report.buzzwords.length}) & Sections`,
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 rounded-lg px-3 py-2 text-xs font-bold transition-colors sm:text-sm ${
                    activeTab === tab.id
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* TAB 1: Overview */}
            {activeTab === 'overview' && (
              <div className="space-y-5">
                {/* 4 Category Scores */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                  <h3 className="mb-4 text-base font-extrabold text-slate-900">
                    4-Pillar Resume Breakdown
                  </h3>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {report.categories.map((cat) => (
                      <div key={cat.key} className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="text-sm font-bold text-slate-800">{cat.label}</span>
                          <span
                            className={`text-sm font-extrabold ${
                              cat.score >= 70
                                ? 'text-emerald-600'
                                : cat.score >= 45
                                ? 'text-amber-600'
                                : 'text-red-600'
                            }`}
                          >
                            {cat.score}/100
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                          <div
                            className={`h-full rounded-full transition-all ${
                              cat.score >= 70
                                ? 'bg-emerald-500'
                                : cat.score >= 45
                                ? 'bg-amber-500'
                                : 'bg-red-500'
                            }`}
                            style={{ width: `${cat.score}%` }}
                          />
                        </div>
                        <p className="mt-2 text-xs text-slate-600">{cat.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 6-Second Recruiter Simulation */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                  <h3 className="mb-2 text-base font-extrabold text-slate-900">
                    6-Second Recruiter Skim Simulation
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {report.sixSecondTest.firstImpression}
                  </p>
                  {report.jdMatch.hasJd && (
                    <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/60 p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wide text-blue-900">
                          Job Description Keyword Match
                        </span>
                        <span className="text-sm font-extrabold text-blue-700">
                          {report.jdMatch.score}%
                        </span>
                      </div>
                      {report.jdMatch.missing.length > 0 && (
                        <p className="mt-2 break-anywhere text-xs text-red-700">
                          <strong>Missing keywords:</strong>{' '}
                          {report.jdMatch.missing.slice(0, 10).join(', ')}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Red Flags & Strengths */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm">
                    <h3 className="mb-3 flex items-center gap-2 text-sm font-extrabold text-red-700">
                      <XCircle size={17} />
                      Top Red Flags ({report.redFlags.length})
                    </h3>
                    {report.redFlags.length > 0 ? (
                      <ul className="space-y-2 text-xs leading-relaxed text-slate-700">
                        {report.redFlags.map((flag) => (
                          <li key={flag} className="flex items-start gap-2">
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                            <span>{flag}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-slate-500">No major red flags detected.</p>
                    )}
                  </div>

                  <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
                    <h3 className="mb-3 flex items-center gap-2 text-sm font-extrabold text-emerald-700">
                      <CheckCircle2 size={17} />
                      What Actually Works ({report.strengths.length})
                    </h3>
                    {report.strengths.length > 0 ? (
                      <ul className="space-y-2 text-xs leading-relaxed text-slate-700">
                        {report.strengths.map((s) => (
                          <li key={s} className="flex items-start gap-2">
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-slate-500">
                        Few standout strengths yet — start with the Quick Wins below.
                      </p>
                    )}
                  </div>
                </div>

                {/* Quick Wins */}
                <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-5 sm:p-6">
                  <h3 className="mb-3 flex items-center gap-2 text-base font-extrabold text-slate-900">
                    <Sparkles size={18} className="text-blue-600" />
                    Fastest Fixes to Lift Your Score Today
                  </h3>
                  <ol className="space-y-2.5 text-sm text-slate-700">
                    {report.quickWins.map((win, idx) => (
                      <li key={win} className="flex items-start gap-2.5">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                          {idx + 1}
                        </span>
                        <span>{win}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            )}

            {/* TAB 2: Line-by-Line Bullet Roaster & Rewriter */}
            {activeTab === 'bullets' && (
              <div className="space-y-4">
                {report.bulletRoasts.length > 0 ? (
                  report.bulletRoasts.map((b, i) => (
                    <div
                      key={`${i}-${b.original.slice(0, 20)}`}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                            b.severity === 'high'
                              ? 'bg-red-100 text-red-700'
                              : b.severity === 'medium'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-emerald-100 text-emerald-700'
                          }`}
                        >
                          {b.severity === 'high'
                            ? 'Needs Heavy Rewrite'
                            : b.severity === 'medium'
                            ? 'Weak Bullet'
                            : 'Strong Bullet'}
                        </span>
                        {b.issues.length > 0 && (
                          <span className="text-xs font-medium text-slate-500">
                            {b.issues.join(' · ')}
                          </span>
                        )}
                      </div>

                      <div className="rounded-lg bg-red-50/60 p-3 text-xs text-slate-700">
                        <span className="font-bold uppercase tracking-wide text-red-700">Before: </span>
                        <span className="break-anywhere">&ldquo;{b.original}&rdquo;</span>
                      </div>

                      <p className="my-2.5 text-sm font-medium text-slate-800">
                        🔥 <span className="italic">{b.roastComment}</span>
                      </p>

                      <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-slate-800">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <span className="inline-flex items-center gap-1 font-bold uppercase tracking-wide text-emerald-800">
                              <Wand2 size={12} />
                              Suggested Rewrite:
                            </span>
                            <p className="mt-1 break-anywhere font-medium text-slate-900">
                              {b.rewrite}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => copyText(b.rewrite, `bullet-${i}`)}
                            className="shrink-0 rounded-md border border-emerald-300 bg-white px-2.5 py-1 text-[11px] font-bold text-emerald-800 hover:bg-emerald-100"
                          >
                            {copiedId === `bullet-${i}` ? 'Copied' : 'Copy'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600">
                    No bullet lines were detected. Paste bullet points starting with &ldquo;-&rdquo; or
                    &ldquo;•&rdquo; in your Experience section for line-by-line rewrites.
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: Buzzwords & Section-by-Section Audit */}
            {activeTab === 'sections' && (
              <div className="space-y-5">
                {/* Buzzword Hall of Shame */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                  <h3 className="mb-3 text-base font-extrabold text-slate-900">
                    Buzzword &amp; Cliché Radar ({report.buzzwords.length})
                  </h3>
                  {report.buzzwords.length > 0 ? (
                    <div className="space-y-3">
                      {report.buzzwords.map((bw) => (
                        <div
                          key={bw.phrase}
                          className="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5 text-xs"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="rounded bg-red-100 px-2 py-0.5 font-mono font-bold text-red-800">
                              &ldquo;{bw.phrase}&rdquo; × {bw.count}
                            </span>
                          </div>
                          <p className="mt-1.5 text-slate-700">
                            <strong>Why it hurts:</strong> {bw.whyBad}
                          </p>
                          <p className="mt-1 text-emerald-800">
                            <strong>Use instead:</strong> {bw.replacement}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-emerald-700">
                      Zero generic clichés detected — nice clean writing!
                    </p>
                  )}
                </div>

                {/* Section-by-Section */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                  <h3 className="mb-4 text-base font-extrabold text-slate-900">
                    Section-by-Section Breakdown
                  </h3>
                  <div className="space-y-3">
                    {report.sections.map((sec) => (
                      <div
                        key={sec.id}
                        className="rounded-xl border border-slate-200 p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-slate-900">{sec.label}</span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                              sec.status === 'pass'
                                ? 'bg-emerald-100 text-emerald-800'
                                : sec.status === 'warn'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {sec.score}/100
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{sec.roast}</p>
                        <p className="mt-1.5 text-xs font-medium text-blue-700">
                          <strong>Fix:</strong> {sec.fix}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-white p-6 text-center sm:p-10">
            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-3xl">
              🔥
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Ready to Hear What Recruiters Actually Think?
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
              Drop your PDF or paste your resume on the left, pick your heat level (Mild, Medium,
              or Savage), and get an instant 6-second recruiter audit + line-by-line bullet rewrites.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => loadSample(SAMPLE_BAD_RESUME, 'Flawed Resume Sample')}
                className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-slate-800"
              >
                Roast a Flawed Demo Resume
              </button>
              <Link
                href="/free-ats-scanner"
                className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50"
              >
                Or Run Pure ATS Scan
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
