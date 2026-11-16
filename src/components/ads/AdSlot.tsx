import React from 'react';

interface AdSlotProps { width?: string; height?: string; className?: string; }
export default function AdSlot({ width = "100%", height = "250px", className = "" }: AdSlotProps) {
  return (
    <div className={`flex items-center justify-center bg-slate-100 border border-dashed border-slate-300 text-slate-400 text-sm rounded-md ${className}`} style={{ width, height }}>
      <div className="text-center">
        <p className="font-semibold text-slate-500">Ad Space</p>
        <p className="text-xs">(AdSense / Affiliate)</p>
      </div>
    </div>
  );
}
