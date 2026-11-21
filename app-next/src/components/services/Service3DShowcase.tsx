'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { Sparkles, Box, ShieldCheck } from 'lucide-react';

const Interactive3DRoom = dynamic(() => import('../3d/Interactive3DRoom'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[480px] rounded-3xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center text-amber-400 gap-3">
      <div className="w-10 h-10 border-2 border-amber-400 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-xs uppercase font-mono tracking-widest text-slate-300">
        Initializing 3D Material Studio...
      </p>
    </div>
  ),
});

interface Service3DShowcaseProps {
  serviceTitle: string;
}

export default function Service3DShowcase({ serviceTitle }: Service3DShowcaseProps) {
  return (
    <section className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Interactive 3D Material Simulator</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Visualize {serviceTitle} in 3D Space
          </h2>
          <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">
            Test luxury flooring materials, imported Italian marble, and Asian Paints Royale wall palettes under varied solar and ambient lighting conditions before finalizing your BOQ.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-3 py-2 rounded-xl shrink-0">
          <ShieldCheck className="w-4 h-4" />
          <span>Real-Time PBR Shaders</span>
        </div>
      </div>

      {/* Interactive 3D Room Component */}
      <Interactive3DRoom />

      <div className="flex items-center gap-2 text-[11px] text-slate-400 pt-1">
        <Box className="w-3.5 h-3.5 text-amber-400 shrink-0" />
        <span>
          Click and drag to rotate the camera. Pinch or scroll to zoom in/out. Use the control cards below the viewport to switch flooring materials, wall shades, and day/sunset/night lighting.
        </span>
      </div>
    </section>
  );
}
