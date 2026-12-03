'use client';
import React, { useRef, useEffect, useState, useCallback } from 'react';

const A4_WIDTH = 794; // px at 96dpi
const A4_HEIGHT = 1123;

export default function ResumePreview({ data, compact = false }: { data: any; compact?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [sheetHeight, setSheetHeight] = useState(A4_HEIGHT);

  const updateScale = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const containerWidth = container.clientWidth;
    // Tighter gutters on phones so the A4 sheet uses nearly the whole width.
    const gutter = containerWidth < 640 ? 16 : 48;
    const availableWidth = Math.max(containerWidth - gutter, 240);
    const newScale = Math.min(availableWidth / A4_WIDTH, 1);

    setScale(newScale);
    // offsetHeight is unaffected by CSS transform → natural A4 height.
    if (sheetRef.current) {
      setSheetHeight(sheetRef.current.offsetHeight || A4_HEIGHT);
    }
  }, []);

  useEffect(() => {
    updateScale();

    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateScale);
      return () => window.removeEventListener('resize', updateScale);
    }

    const observer = new ResizeObserver(updateScale);
    observer.observe(container);
    if (sheetRef.current) observer.observe(sheetRef.current);
    window.addEventListener('resize', updateScale);

    const timer = window.setTimeout(updateScale, 150);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateScale);
      window.clearTimeout(timer);
    };
  }, [updateScale, data]);

  const b = data.basics || {};
  const exp = data.experience || [];
  const edu = data.education || [];
  const skills: string[] = Array.isArray(data.skills)
    ? data.skills.filter((s: any) => typeof s === 'string' && s.trim())
    : [];
  const themeColor = data.settings?.color || '#000000';

  // Section labels are plain <div>s (not <h1>/<h2>) so the surrounding page
  // keeps exactly one real <h1> for SEO and accessibility.
  const sectionStyle = { color: themeColor, borderColor: themeColor };

  return (
    <div
      id="resume-print-wrapper"
      ref={containerRef}
      className={`flex w-full max-w-full justify-center items-start overflow-hidden px-2 pt-[var(--resume-padding)] ${
        compact ? 'pb-6' : 'pb-20'
      } sm:px-6`}
    >
      {/* The frame reserves exactly the scaled footprint, so the 794px sheet
          never forces horizontal scroll on small screens. */}
      <div
        id="resume-scale-frame"
        className="relative shrink-0"
        style={{ width: A4_WIDTH * scale, height: sheetHeight * scale }}
      >
        <div
          id="resume-sheet"
          ref={sheetRef}
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            width: `${A4_WIDTH}px`,
            minHeight: `${A4_HEIGHT}px`,
            position: 'absolute',
            top: 0,
            left: 0,
          }}
          className="bg-white shadow-xl transition-transform duration-200"
        >
          <div id="resume-print-container" className="w-full h-full p-[20mm] box-border text-slate-800 bg-white">
            {/* Header */}
            <div className="text-center mb-6">
              <div className="text-4xl font-semibold m-0 leading-tight break-anywhere" style={{ color: themeColor }}>
                {b.name || 'Your Name'}
              </div>

              <div className="flex justify-center flex-wrap gap-x-4 gap-y-1 mt-2 text-[11pt] text-gray-700 break-anywhere">
                {b.email && <span>{b.email}</span>}
                {b.phone && <span className="border-l border-gray-400 pl-4">{b.phone}</span>}
                {b.location && <span className="border-l border-gray-400 pl-4">{b.location}</span>}
                {b.website && (
                  <span className="border-l border-gray-400 pl-4" style={{ color: themeColor }}>
                    {b.website}
                  </span>
                )}
              </div>
            </div>

            {/* Objective / Summary */}
            {b.objective && (
              <div className="mb-5">
                <div
                  className="text-[12pt] font-bold pb-1 mb-2 uppercase tracking-wider border-b-2"
                  style={sectionStyle}
                >
                  Professional Summary
                </div>
                <p className="text-[11pt] leading-snug whitespace-pre-wrap break-anywhere">{b.objective}</p>
              </div>
            )}

            {/* Work Experience */}
            {exp.length > 0 && (
              <div className="mb-5">
                <div
                  className="text-[12pt] font-bold pb-1 mb-2 uppercase tracking-wider border-b-2"
                  style={sectionStyle}
                >
                  Work Experience
                </div>
                {exp.map((item: any, i: number) => (
                  <div key={i} className="mb-3">
                    <div className="flex justify-between items-end gap-2 font-bold text-[11pt]">
                      <span className="break-anywhere">{item.company || 'Company Name'}</span>
                      <span className="shrink-0">{item.date || 'Date'}</span>
                    </div>
                    <div className="italic text-[11pt] mb-1">{item.position || 'Job Title'}</div>
                    <div className="text-[11pt] leading-snug whitespace-pre-wrap pl-4 border-l-2 border-gray-200 mt-1 break-anywhere">
                      {item.description || 'Description...'}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Skills */}
            {skills.length > 0 && (
              <div className="mb-5">
                <div
                  className="text-[12pt] font-bold pb-1 mb-2 uppercase tracking-wider border-b-2"
                  style={sectionStyle}
                >
                  Skills
                </div>
                <p className="text-[11pt] leading-snug break-anywhere">{skills.join(' • ')}</p>
              </div>
            )}

            {/* Education */}
            {edu.length > 0 && (
              <div className="mb-5">
                <div
                  className="text-[12pt] font-bold pb-1 mb-2 uppercase tracking-wider border-b-2"
                  style={sectionStyle}
                >
                  Education
                </div>
                {edu.map((item: any, i: number) => (
                  <div key={i} className="mb-3">
                    <div className="flex justify-between items-end gap-2 font-bold text-[11pt]">
                      <span className="break-anywhere">{item.school || 'School Name'}</span>
                      <span className="shrink-0">{item.date || 'Date'}</span>
                    </div>
                    <div className="flex justify-between items-end gap-2 text-[11pt]">
                      <span className="italic break-anywhere">{item.degree || 'Degree'}</span>
                      <span className="shrink-0">{item.gpa ? `GPA: ${item.gpa}` : ''}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}