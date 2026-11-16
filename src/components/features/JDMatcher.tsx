'use client';
import React, { useState } from 'react';
import { calculateMatchScore } from '@/lib/ats-matcher';

export default function JDMatcher({ resumeText }: { resumeText: string }) {
  const [jdText, setJdText] = useState('');
  const [results, setResults] = useState<{score: number, matched: string[], missing: string[]} | null>(null);

  const handleMatch = () => {
    if (!jdText.trim() || !resumeText.trim()) return;
    const res = calculateMatchScore(resumeText, jdText);
    setResults(res);
  };

  return (
    <div>
      <h2 className="text-xl font-bold text-primary mb-4">Job Description Keyword Matcher</h2>
      <p className="text-sm text-slate-500 mb-4">Paste the JD here to see how well your resume matches (100% Client-Side, No API limits).</p>
      
      <textarea 
        className="w-full h-40 p-3 border border-slate-300 rounded-md focus:ring-primary mb-4 text-sm"
        value={jdText}
        onChange={(e) => setJdText(e.target.value)}
        placeholder="Paste Job Description here..."
      />
      <button 
        onClick={handleMatch}
        className="bg-primary text-white px-6 py-2 rounded-md font-semibold mb-6 hover:bg-blue-800 transition"
      >
        Calculate Match Score
      </button>

      {results && (
        <div className="border-t border-slate-200 pt-6">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-2xl font-bold text-slate-800">Score:</span>
            <div className="flex-1 h-6 bg-slate-200 rounded-full overflow-hidden">
              <div 
                className={`h-full ${results.score > 75 ? 'bg-success' : results.score > 50 ? 'bg-yellow-500' : 'bg-danger'}`}
                style={{ width: `${results.score}%` }}
              />
            </div>
            <span className="font-bold">{results.score}%</span>
          </div>

          <div className="mb-4">
            <h4 className="font-semibold text-success mb-2">Matched Keywords</h4>
            <div className="flex flex-wrap gap-2">
              {results.matched.length > 0 ? results.matched.map(k => (
                <span key={k} className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">{k}</span>
              )) : <span className="text-sm text-slate-500">No significant matches found.</span>}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-danger mb-2">Missing Keywords (Add these!)</h4>
            <div className="flex flex-wrap gap-2">
              {results.missing.length > 0 ? results.missing.map(k => (
                <span key={k} className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">{k}</span>
              )) : <span className="text-sm text-slate-500">Looking good!</span>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
