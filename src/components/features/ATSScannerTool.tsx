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
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 space-y-5">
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
              className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed px-4 py-5 text-sm transition-colors ${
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
                  <FileText size={18} className="text-primary" />
                  <span className="text-slate-600">
                    Drag & drop a PDF here or <span className="font-semibold text-primary">browse</span> — we'll extract the text for you.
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
              className="w-full h-64 p-4 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent text-sm font-mono"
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
              className="w-full h-32 p-4 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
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

      <div className="space-y-6">
        {scanResult ? (
          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
            <h3 className="text-xl font-bold text-slate-800 mb-6 border-b pb-2">Your ATS Report</h3>

            <div className="flex flex-col items-center justify-center mb-8">
              <div
                className={`text-6xl font-extrabold ${
                  scanResult.finalScore > 75 ? 'text-success' : scanResult.finalScore > 50 ? 'text-yellow-500' : 'text-danger'
                }`}
              >
                {scanResult.finalScore}
                <span className="text-3xl text-slate-400">%</span>
              </div>
              <p className="text-sm font-semibold text-slate-500 mt-2">OVERALL ATS SCORE</p>
            </div>

            <div className="space-y-6 text-sm">
              <div>
                <div className="flex justify-between font-semibold mb-2">
                  <span className="text-slate-700">JD Keyword Match</span>
                  <span className={jdText ? 'text-primary' : 'text-slate-400'}>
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
                  <p className="text-xs text-danger mt-2 font-medium">
                    Missing: {scanResult.matchResult.missing.slice(0, 5).join(', ')}...
                  </p>
                )}
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-2">
                  <span className="text-slate-700">Action Verbs Used</span>
                  <span className="text-primary">{scanResult.verbScore}/100</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-success h-full rounded-full transition-all" style={{ width: `${scanResult.verbScore}%` }}></div>
                </div>
                <p className="text-xs text-slate-500 mt-2 font-medium">
                  Found: {scanResult.foundVerbs.join(', ') || 'None detected'}
                </p>
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-2">
                  <span className="text-slate-700">Quantifiable Metrics (%, $)</span>
                  <span className="text-primary">{scanResult.metricsScore}/100</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-success h-full rounded-full transition-all" style={{ width: `${scanResult.metricsScore}%` }}></div>
                </div>
                {scanResult.metricsScore < 100 && (
                  <p className="text-xs text-slate-500 mt-2">Tip: ATS systems look for numbers and percentages to measure impact.</p>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100">
                <p className="font-semibold text-slate-700 flex justify-between">
                  <span>Word Count / Length</span>
                  <span className={scanResult.lengthScore === 100 ? 'text-success' : 'text-yellow-600'}>
                    {scanResult.wordCount} words
                  </span>
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-[400px] flex flex-col items-center justify-center bg-slate-50 border-2 border-dashed border-slate-300 rounded-lg p-6 text-center">
            <div className="text-4xl mb-4" aria-hidden="true">
              🔍
            </div>
            <h3 className="font-bold text-slate-700 mb-2">Awaiting Scan</h3>
            <p className="text-sm text-slate-500">Upload a PDF or paste your text and click 'Run ATS Scan' to generate your detailed report.</p>
          </div>
        )}

        <AdSlot height="250px" />
      </div>
    </div>
  );
}