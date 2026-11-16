'use client';
import React, { useRef, useState } from 'react';
import { Loader2, FileText, AlertTriangle } from 'lucide-react';
import AdSlot from '@/components/ads/AdSlot';
import { calculateMatchScore } from '@/lib/ats-matcher';
import { extractTextFromPdf } from '@/lib/pdf-parser';

export default function ATSScannerTool() {
  const [resumeText, setResumeText] = useState('');
  const [jdText, setJdText] = useState('');
  const [scanResult, setScanResult] = useState<any>(null);
  const [isParsing, setIsParsing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadMsg, setUploadMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const runFullScan = () => {
    if (!resumeText.trim()) return;

    const matchResult = jdText.trim()
      ? calculateMatchScore(resumeText, jdText)
      : { score: 0, matched: [], missing: [] };

    const actionVerbs = ['managed', 'led', 'developed', 'created', 'increased', 'reduced', 'improved', 'designed', 'built', 'resolved', 'achieved', 'streamlined', 'optimized'];
    const textLower = resumeText.toLowerCase();
    const foundVerbs = actionVerbs.filter((v) => textLower.includes(v));
    const verbScore = Math.min((foundVerbs.length / 5) * 100, 100);

    const hasNumbers = /\d/.test(resumeText);
    const hasPercentages = /%/.test(resumeText);
    const metricsScore = (hasNumbers ? 50 : 0) + (hasPercentages ? 50 : 0);

    const wordCount = resumeText.trim().split(/\s+/).length;
    const lengthScore = wordCount > 150 && wordCount < 900 ? 100 : wordCount < 150 ? 50 : 70;

    let finalScore = 0;
    if (jdText.trim()) {
      finalScore = Math.round(
        matchResult.score * 0.45 + verbScore * 0.25 + metricsScore * 0.2 + lengthScore * 0.1
      );
    } else {
      finalScore = Math.round(verbScore * 0.4 + metricsScore * 0.4 + lengthScore * 0.2);
    }

    setScanResult({
      finalScore,
      matchResult,
      verbScore,
      metricsScore,
      lengthScore,
      wordCount,
      foundVerbs,
    });
  };

  const handlePdf = async (file: File) => {
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setUploadMsg('Please upload a PDF file.');
      return;
    }
    setIsParsing(true);
    setUploadMsg(null);
    try {
      const { text, hasText } = await extractTextFromPdf(file);
      if (!hasText) {
        setUploadMsg('No selectable text found. This PDF may be a scanned image — paste the text instead.');
      } else {
        setResumeText(text);
        setUploadMsg(`Loaded text from ${file.name}. Click “Run ATS Scan” to score it.`);
      }
    } catch (err) {
      console.error(err);
      setUploadMsg('We could not read that PDF. Please try another file or paste the text.');
    } finally {
      setIsParsing(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
      <div className="min-w-0 space-y-6 lg:col-span-2">
        <div className="space-y-5 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          {/* PDF uploader */}
          <div>
            <span className="block text-sm font-bold text-slate-700 mb-2">Upload PDF (optional)</span>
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
                if (f) handlePdf(f);
              }}
              onClick={() => !isParsing && fileInputRef.current?.click()}
              className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-3 py-5 text-center text-sm transition-colors sm:flex-row sm:px-4 ${
                isDragging ? 'border-primary bg-blue-50' : 'border-slate-300 bg-slate-50 hover:border-primary hover:bg-blue-50/40'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf,.pdf"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handlePdf(f);
                  e.target.value = '';
                }}
              />
              {isParsing ? (
                <>
                  <Loader2 size={18} className="animate-spin text-primary" />
                  <span className="font-semibold text-slate-700">Extracting text…</span>
                </>
              ) : (
                <>
                  <FileText size={18} className="shrink-0 text-primary" />
                  <span className="break-anywhere text-slate-600">
                    Drag & drop a PDF here or <span className="font-semibold text-primary">browse</span> — we'll
                    extract the text for you.
                  </span>
                </>
              )}
            </div>
            {uploadMsg && (
              <p className="mt-2 flex items-start gap-1.5 text-xs text-slate-600">
                <AlertTriangle size={14} className="mt-0.5 shrink-0 text-amber-500" />
                {uploadMsg}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="resume-input" className="block text-sm font-bold text-slate-700 mb-2">
              1. Paste Your Resume Content (Required)
            </label>
            <textarea
              id="resume-input"
              className="h-56 w-full rounded-md border border-slate-300 p-3 text-sm font-mono focus:border-transparent focus:ring-2 focus:ring-primary sm:h-64 sm:p-4"
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste all text from your resume PDF or Word document here..."
            />
          </div>
          <div>
            <label htmlFor="jd-input" className="block text-sm font-bold text-slate-700 mb-2">
              2. Paste Job Description (Optional but recommended)
            </label>
            <textarea
              id="jd-input"
              className="h-32 w-full rounded-md border border-slate-300 p-3 text-sm focus:border-transparent focus:ring-2 focus:ring-primary sm:p-4"
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder="Paste the job requirements to get a keyword match score..."
            />
          </div>
          <button
            onClick={runFullScan}
            className="w-full bg-primary text-white py-4 rounded-md font-bold text-lg hover:bg-blue-800 transition-colors shadow-sm"
          >
            Run ATS Scan
          </button>
        </div>
      </div>

      <div className="min-w-0 space-y-6">
        {scanResult ? (
          <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <h3 className="mb-6 border-b pb-2 text-lg font-bold text-slate-800 sm:text-xl">Your ATS Report</h3>

            <div className="mb-8 flex flex-col items-center justify-center">
              <div
                className={`text-5xl font-extrabold sm:text-6xl ${
                  scanResult.finalScore > 75 ? 'text-success' : scanResult.finalScore > 50 ? 'text-yellow-500' : 'text-danger'
                }`}
              >
                {scanResult.finalScore}
                <span className="text-2xl text-slate-400 sm:text-3xl">%</span>
              </div>
              <p className="mt-2 text-xs font-semibold text-slate-500 sm:text-sm">OVERALL ATS SCORE</p>
            </div>

            <div className="space-y-6 text-sm">
              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-1 font-semibold">
                  <span className="text-slate-700">JD Keyword Match</span>
                  <span className={`shrink-0 ${jdText ? 'text-primary' : 'text-slate-400'}`}>
                    {jdText ? `${scanResult.matchResult.score}/100` : 'No JD'}
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-primary h-full rounded-full transition-all"
                    style={{ width: `${jdText ? scanResult.matchResult.score : 0}%` }}
                  ></div>
                </div>
                {jdText && scanResult.matchResult.missing.length > 0 && (
                  <p className="mt-2 break-anywhere text-xs font-medium text-danger">
                    Missing: {scanResult.matchResult.missing.slice(0, 5).join(', ')}...
                  </p>
                )}
              </div>

              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-1 font-semibold">
                  <span className="text-slate-700">Action Verbs Used</span>
                  <span className="shrink-0 text-primary">{scanResult.verbScore}/100</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-success h-full rounded-full transition-all" style={{ width: `${scanResult.verbScore}%` }}></div>
                </div>
                <p className="mt-2 break-anywhere text-xs font-medium text-slate-500">
                  Found: {scanResult.foundVerbs.join(', ') || 'None detected'}
                </p>
              </div>

              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-1 font-semibold">
                  <span className="text-slate-700">Quantifiable Metrics (%, $)</span>
                  <span className="shrink-0 text-primary">{scanResult.metricsScore}/100</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-success h-full rounded-full transition-all" style={{ width: `${scanResult.metricsScore}%` }}></div>
                </div>
                {scanResult.metricsScore < 100 && (
                  <p className="text-xs text-slate-500 mt-2">Tip: ATS systems look for numbers and percentages to measure impact.</p>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100">
                <p className="flex flex-wrap items-center justify-between gap-1 font-semibold text-slate-700">
                  <span>Word Count / Length</span>
                  <span className={`shrink-0 ${scanResult.lengthScore === 100 ? 'text-success' : 'text-yellow-600'}`}>
                    {scanResult.wordCount} words
                  </span>
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 p-6 py-10 text-center sm:h-[400px]">
            <div className="mb-4 text-4xl" aria-hidden="true">
              🔍
            </div>
            <h3 className="mb-2 font-bold text-slate-700">Awaiting Scan</h3>
            <p className="text-sm text-slate-500">
              Upload a PDF or paste your text and click 'Run ATS Scan' to generate your detailed report.
            </p>
          </div>
        )}

        <AdSlot height="250px" />
      </div>
    </div>
  );
}