'use client';
import React from 'react';
import { sampleResumes } from '@/data/sampleResumes';

export default function TemplateSelector({ onSelect }: { onSelect: (data: any) => void }) {
  return (
    <select 
      className="border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 bg-white cursor-pointer hover:border-gray-400 outline-none font-medium shadow-sm"
      onChange={(e) => {
        if(e.target.value) {
            const selected = sampleResumes.find(r => r.id === e.target.value);
            if(selected && selected.data) onSelect(selected.data);
        }
      }}
      defaultValue=""
    >
      <option value="" disabled>Load Sample Template...</option>
      {sampleResumes.map(r => (
        <option key={r.id} value={r.id}>{r.title}</option>
      ))}
    </select>
  );
}