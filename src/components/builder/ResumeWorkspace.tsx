'use client';
import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Upload, Loader2, RotateCcw, FileText, CheckCircle2, AlertTriangle } from 'lucide-react';
import ResumeForm from '@/components/builder/ResumeForm';
import ResumePreview from '@/components/builder/ResumePreview';
import TemplateSelector from '@/components/features/TemplateSelector';
import { sampleResumes } from '@/data/sampleResumes';
import { demoResume, emptyResume, type ResumeData } from '@/data/demoResume';
import { parseResumeFromPdf } from '@/lib/pdf-parser';

// Deep-clone so in-place edits in the form never mutate shared constants.
const clone = (d: ResumeData): ResumeData => JSON.parse(JSON.stringify(d));

export default function ResumeWorkspace() {
  const [resumeData, setResumeData] = useState<ResumeData>(() => clone(demoResume));
  const [isParsing, setIsParsing] = useState(false);
  const [showDropzone, setShowDropzone] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [importBanner, setImportBanner] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);

  // Deep-link support: /free-resume-builder?template=software-engineer
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const templateId = new URLSearchParams(window.location.search).get('template');
    if (!templateId) return;
    const selected = sampleResumes.find((r) => r.id === templateId);
    if (selected?.data) setResumeData(clone(selected.data as ResumeData));
  }, []);

  const loadTemplate = (templateData: any) => {
    setResumeData(clone(templateData as ResumeData));
    setImportBanner(null);
  };

  const handleDownload = () => {
    window.print();
  };

  const handleClear = () => {
    setResumeData(clone(emptyResume));
    setImportBanner(null);
    setErrorMsg(null);
  };

  const handlePdf = useCallback(async (file: File) => {
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setErrorMsg('Please upload a PDF file.');
      return;
    }
    setErrorMsg(null);
    setIsParsing(true);
    try {
      // Small delay so the loader is perceivable and the UI feels responsive.
      const [result] = await Promise.all([
        parseResumeFromPdf(file),
        new Promise((res) => setTimeout(res, 1000)),
      ]);
      if (result.warnings.length > 0 && result.data.basics.name === 'Your Name') {
        setErrorMsg(result.warnings.join(' '));
      }
      setResumeData(clone(result.data));
      setImportBanner(
        `Resume imported from ${file.name}! Review and edit any section below, or switch templates anytime.`,
      );
      setShowDropzone(false);
    } catch (err) {
      console.error(err);
      setErrorMsg('We could not read that PDF. Please try another file.');
    } finally {
      setIsParsing(false);
    }
  }, []);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handlePdf(file);
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handlePdf(file);
    e.target.value = '';
  };

  return (
    <div id="resume-workspace" className="h-full w-full overflow-hidden bg-gray-50 flex flex-col rounded-xl border border-gray-200">
      {/* Toolbar */}
      <div data-print-hide className="h-auto md:h-16 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3 bg-white shrink-0 z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <h2 className="text-base sm:text-lg font-bold text-gray-800">Resume Workspace</h2>
          <span className="hidden sm:inline text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded font-medium">100% in your browser</span>
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <button
            type="button"
            onClick={() => setShowDropzone((s) => !s)}
            className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 transition text-white px-3 sm:px-4 py-2 rounded font-bold shadow-sm text-sm"
          >
            <Upload size={16} />
            Upload PDF to Auto-Build
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 bg-white border border-gray-300 hover:bg-gray-50 transition text-gray-700 px-3 py-2 rounded font-semibold shadow-sm text-sm"
          >
            <RotateCcw size={15} />
            Clear
          </button>
          <TemplateSelector onSelect={loadTemplate} />
          <button
            onClick={handleDownload}
            className="bg-blue-600 hover:bg-blue-700 transition text-white px-4 sm:px-5 py-2 rounded font-bold shadow-sm text-sm"
          >
            Download PDF
          </button>
        </div>
      </div>

      {/* Import banner */}
      {importBanner && (
        <div data-print-hide className="flex items-start gap-2 bg-emerald-50 border-b border-emerald-200 px-4 sm:px-6 py-2 text-sm text-emerald-800">
          <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
          <p className="flex-1">{importBanner}</p>
          <button onClick={() => setImportBanner(null)} className="text-emerald-600 hover:text-emerald-800 font-bold" aria-label="Dismiss">
            ×
          </button>
        </div>
      )}

      {/* Error message */}
      {errorMsg && (
        <div data-print-hide className="flex items-start gap-2 bg-amber-50 border-b border-amber-200 px-4 sm:px-6 py-2 text-sm text-amber-800">
          <AlertTriangle size={18} className="mt-0.5 shrink-0" />
          <p className="flex-1">{errorMsg}</p>
          <button onClick={() => setErrorMsg(null)} className="text-amber-600 hover:text-amber-800 font-bold" aria-label="Dismiss">
            ×
          </button>
        </div>
      )}

      {/* Dropzone */}
      {(showDropzone || isParsing) && (
        <div
          data-print-hide
          ref={dropRef}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={onDrop}
          onClick={() => !isParsing && fileInputRef.current?.click()}
          className={`m-4 cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
            isDragging ? 'border-emerald-500 bg-emerald-50' : 'border-gray-300 bg-white hover:border-emerald-400 hover:bg-emerald-50/40'
          }`}
        >
          <input ref={fileInputRef} type="file" accept="application/pdf,.pdf" className="hidden" onChange={onFileChange} />
          {isParsing ? (
            <div className="flex flex-col items-center gap-2 text-gray-700">
              <Loader2 size={28} className="animate-spin text-emerald-600" />
              <p className="font-semibold">Extracting your resume details…</p>
              <p className="text-xs text-gray-500">Parsing locally in your browser. Nothing is uploaded.</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1 text-gray-600">
              <FileText size={28} className="text-emerald-600" />
              <p className="font-semibold text-gray-800">Upload existing PDF to auto-build</p>
              <p className="text-xs text-gray-500">Drag & drop your PDF here, or click to browse. We'll fill the editor and preview instantly.</p>
            </div>
          )}
        </div>
      )}

      <div id="resume-grid" className="grid grid-cols-1 md:grid-cols-6 h-[1400px] md:h-[calc(100vh-var(--top-nav-bar-height)-4rem)]">
        <div data-print-hide className="col-span-3 h-full overflow-y-auto scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300 flex justify-center md:justify-end pb-10">
          <ResumeForm data={resumeData} onChange={setResumeData} />
        </div>

        <div id="resume-preview-column" className="col-span-3 h-full overflow-y-auto scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300 relative flex justify-center md:justify-start border-l-2 border-gray-200">
          <ResumePreview data={resumeData} />
        </div>
      </div>
    </div>
  );
}