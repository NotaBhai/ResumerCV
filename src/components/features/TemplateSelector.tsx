'use client';
import React from 'react';
import { sampleResumes } from '@/data/sampleResumes';

export default function TemplateSelector({ onSelect }: { onSelect: (data: any) => void }) {
  return (
    <select
      aria-label="Load a sample resume template"
      className="w-full min-w-0 max-w-full cursor-pointer rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm outline-none hover:border-gray-400 sm:w-auto"
      onChange={(e) => {
        if (e.target.value) {
          const selected = sampleResumes.find((r) => r.id === e.target.value);
          if (selected && selected.data) onSelect(selected.data);
        }
      }}
      defaultValue=""
    >
      <option value="" disabled>
        Load Sample Template...
      </option>
      {sampleResumes.map((r) => (
        <option key={r.id} value={r.id}>
          {r.title}
        </option>
      ))}
    </select>
  );
}