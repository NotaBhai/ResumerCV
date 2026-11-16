'use client';
import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  Upload,
  Loader2,
  RotateCcw,
  FileText,
  CheckCircle2,
  AlertTriangle,
  PencilLine,
  Eye,
  Download,
} from 'lucide-react';
import ResumeForm from '@/components/builder/ResumeForm';
import ResumePreview from '@/components/builder/ResumePreview';
import TemplateSelector from '@/components/features/TemplateSelector';
import { sampleResumes } from '@/data/sampleResumes';
import { demoResume, emptyResume, type ResumeData } from '@/data/demoResume';
import { parseResumeFromPdf } from '@/lib/pdf-parser';

// Deep-clone so in-place edits in the form never mutate shared constants.
const clone = (d: ResumeData): ResumeData => JSON.parse(JSON.stringify(d));

type MobileView = 'edit' | 'preview';

export default function ResumeWorkspace() {
  const [resumeData, setResumeData] = useState<ResumeData>(() => clone(demoResume));
  const [isParsing, setIsParsing] = useState(false);
  const [showDropzone, setShowDropzone] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [importBanner, setImportBanner] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  // Mobile/tablet view switcher: the editor and the A4 preview are stacked
  // at <lg, so users toggle between them instead of seeing squished columns.
  const [mobileView, setMobileView] = useState<MobileView>('edit');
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
      <div
        data-print-hide
        className="z-10 flex h-auto shrink-0 flex-wrap items-center justify-between gap-2 border-b border-gray-200 bg-white px-3 py-3 shadow-sm sm:px-4 md:h-16 md:px-6"
      >
        <div className="flex min-w-0 items-center gap-3">
          <h2 className="truncate text-base font-bold text-gray-800 sm:text-lg">Resume Workspace</h2>
          <span className="hidden shrink-0 rounded bg-gray-100 px-2 py-1 text-xs font-medium text-gray-500 sm:inline">
            100% in your browser
          </span>
        </div>
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          <button
            type="button"
            onClick={() => setShowDropzone((s) => !s)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded bg-emerald-600 px-3 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 sm:flex-none sm:px-4"
          >
            <Upload size={16} className="shrink-0" />
            Upload PDF to Auto-Build
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50"
          >
            <RotateCcw size={15} className="shrink-0" />
            Clear
          </button>
          <div className="min-w-0 max-w-full flex-1 sm:flex-none">
            <TemplateSelector onSelect={loadTemplate} />
          </div>
          <button
            type="button"
            onClick={handleDownload}
            className="hidden shrink-0 rounded bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 sm:inline-flex sm:px-5"
          >
            Download PDF
          </button>
        </div>
      </div>

      {/* Import banner */}
      {importBanner && (
        <div data-print-hide className="flex items-start gap-2 bg-emerald-50 border-b border-emerald-200 px-4 sm:px-6 py-2 text-sm text-emerald-800">
          <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
          <p className="flex-1 break-anywhere">{importBanner}</p>
          <button onClick={() => setImportBanner(null)} className="shrink-0 text-emerald-600 hover:text-emerald-800 font-bold" aria-label="Dismiss">
            ×
          </button>
        </div>
      )}

      {/* Error message */}
      {errorMsg && (
        <div data-print-hide className="flex items-start gap-2 bg-amber-50 border-b border-amber-200 px-4 sm:px-6 py-2 text-sm text-amber-800">
          <AlertTriangle size={18} className="mt-0.5 shrink-0" />
          <p className="flex-1 break-anywhere">{errorMsg}</p>
          <button onClick={() => setErrorMsg(null)} className="shrink-0 text-amber-600 hover:text-amber-800 font-bold" aria-label="Dismiss">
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
          className={`mx-2 my-3 cursor-pointer rounded-xl border-2 border-dashed p-5 text-center transition-colors sm:mx-4 sm:my-4 sm:p-6 ${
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

      {/* Mobile / tablet view switcher — hidden once the desktop split kicks in */}
      <div
        data-print-hide
        role="tablist"
        aria-label="Resume builder view"
        className="flex shrink-0 items-center gap-1 border-b border-gray-200 bg-white p-2 lg:hidden"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mobileView === 'edit'}
          onClick={() => setMobileView('edit')}
          className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-2.5 text-sm font-bold transition-colors ${
            mobileView === 'edit' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <PencilLine size={16} aria-hidden="true" />
          Edit Resume
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mobileView === 'preview'}
          onClick={() => setMobileView('preview')}
          className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-2.5 text-sm font-bold transition-colors ${
            mobileView === 'preview' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Eye size={16} aria-hidden="true" />
          Live Preview
        </button>
      </div>

      <div
        id="resume-grid"
        className="grid w-full max-w-full grid-cols-1 lg:h-[calc(100vh-var(--top-nav-bar-height)-4rem)] lg:grid-cols-2"
      >
        {/* Editor column */}
        <div
          data-print-hide
          className={`h-full min-w-0 justify-center overflow-y-auto pb-10 scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300 lg:flex lg:justify-end ${
            mobileView === 'edit' ? 'flex' : 'hidden'
          }`}
        >
          <ResumeForm data={resumeData} onChange={setResumeData} />
        </div>

        {/* Live preview column */}
        <div
          id="resume-preview-column"
          className={`relative h-full min-w-0 justify-center overflow-y-auto scrollbar-thin scrollbar-track-gray-100 scrollbar-thumb-gray-300 lg:flex lg:justify-start lg:border-l-2 lg:border-gray-200 ${
            mobileView === 'preview' ? 'flex' : 'hidden'
          }`}
        >
          <ResumePreview data={resumeData} />
        </div>
      </div>

      {/* Sticky download bar — phones only, since the toolbar button is hidden there */}
      <div
        data-print-hide
        className="sticky bottom-0 z-10 shrink-0 border-t border-gray-200 bg-white/95 p-3 backdrop-blur sm:hidden"
      >
        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-base font-bold text-white shadow-md transition hover:bg-blue-700"
        >
          <Download size={18} aria-hidden="true" />
          Download PDF
        </button>
      </div>
    </div>
  );
}
