'use client';
import React, { useRef, useEffect, useState } from 'react';

export default function ResumePreview({ data }: { data: any }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.clientWidth;
        const targetA4Width = 794;
        const availableWidth = containerWidth - 48;
        const newScale = Math.min(availableWidth / targetA4Width, 1);
        setScale(newScale);
      }
    };

    updateScale();
    setTimeout(updateScale, 100);
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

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
    <div id="resume-print-wrapper" ref={containerRef} className="w-full h-full flex justify-center items-start pt-[var(--resume-padding)] pb-20">
      <div
        id="resume-sheet"
        style={{
          transform: `scale(${scale})`,
          transformOrigin: 'top center',
          width: '794px',
          minHeight: '1123px',
          marginBottom: `${1123 * scale - 1123}px`,
        }}
        className="bg-white shadow-xl flex-shrink-0 transition-transform duration-200"
      >
        <div id="resume-print-container" className="w-full h-full p-[20mm] box-border text-slate-800 bg-white">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="text-4xl font-semibold m-0 leading-tight" style={{ color: themeColor }}>
              {b.name || 'Your Name'}
            </div>

            <div className="flex justify-center flex-wrap gap-x-4 gap-y-1 mt-2 text-[11pt] text-gray-700">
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
              <p className="text-[11pt] leading-snug whitespace-pre-wrap">{b.objective}</p>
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
                  <div className="flex justify-between items-end font-bold text-[11pt]">
                    <span>{item.company || 'Company Name'}</span>
                    <span>{item.date || 'Date'}</span>
                  </div>
                  <div className="italic text-[11pt] mb-1">{item.position || 'Job Title'}</div>
                  <div className="text-[11pt] leading-snug whitespace-pre-wrap pl-4 border-l-2 border-gray-200 mt-1">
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
              <p className="text-[11pt] leading-snug">{skills.join(' • ')}</p>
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
                  <div className="flex justify-between items-end font-bold text-[11pt]">
                    <span>{item.school || 'School Name'}</span>
                    <span>{item.date || 'Date'}</span>
                  </div>
                  <div className="flex justify-between items-end text-[11pt]">
                    <span className="italic">{item.degree || 'Degree'}</span>
                    <span>{item.gpa ? `GPA: ${item.gpa}` : ''}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}