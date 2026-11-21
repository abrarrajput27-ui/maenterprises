'use client';

import React, { useState, useSyncExternalStore, Suspense } from 'react';
import dynamic from 'next/dynamic';
import { companyConfig } from '../../data/companyConfig';
import {
  Phone,
  MessageCircle,
  Eye,
  Sliders,
  CheckCircle2,
  HardHat,
  Sparkles,
  Layers,
  ShieldCheck,
  Compass
} from 'lucide-react';

// Dynamic import with SSR false for Three.js Canvas
const ArchitecturalCanvas = dynamic(() => import('./ArchitecturalCanvas'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex flex-col items-center justify-center bg-[#041021] text-sky-400 gap-3">
      <div className="w-10 h-10 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-xs uppercase tracking-widest font-mono">Initializing 3D Architectural Engine...</p>
    </div>
  )
});

const emptySubscribe = () => () => {};

export default function FuturisticHeroScene() {
  const [stage, setStage] = useState<number>(4);
  const [isExploded, setIsExploded] = useState<boolean>(false);

  const prefersReducedMotion = useSyncExternalStore(
    (callback) => {
      if (typeof window === 'undefined') return () => {};
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      mq.addEventListener('change', callback);
      return () => mq.removeEventListener('change', callback);
    },
    () => (typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false),
    () => false
  );

  const hasWebGL = useSyncExternalStore(
    emptySubscribe,
    () => {
      if (typeof window === 'undefined') return true;
      try {
        const canvas = document.createElement('canvas');
        return Boolean(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
      } catch {
        return false;
      }
    },
    () => true
  );

  const stages = [
    { id: 1, name: 'Foundation', subtitle: 'Piles & Earthwork' },
    { id: 2, name: 'RCC Framing', subtitle: 'Slabs & Columns' },
    { id: 3, name: 'Concealed MEP', subtitle: 'Plumbing & Electrical' },
    { id: 4, name: 'Luxury Facade', subtitle: 'Glass & Penthouse' }
  ];

  return (
    <section className="relative w-full min-h-[640px] lg:min-h-[720px] bg-[#041021] text-white overflow-hidden border-b border-slate-800">
      {/* Background 3D Canvas or Accessible CSS Fallback */}
      <div className="absolute inset-0 z-0">
        {hasWebGL && !prefersReducedMotion ? (
          <Suspense fallback={null}>
            <ArchitecturalCanvas stage={stage} isExploded={isExploded} />
          </Suspense>
        ) : (
          /* High-Performance Accessible 2D/3D Fallback Blueprint */
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#041021] via-[#071d3a] to-[#041021] p-6">
            <div className="max-w-md w-full p-6 rounded-2xl bg-slate-900/80 border border-sky-500/30 text-center shadow-2xl backdrop-blur-md">
              <Compass className="w-12 h-12 text-sky-400 mx-auto mb-3 animate-pulse" />
              <h3 className="text-lg font-bold text-white">Interactive Architectural Visualisation</h3>
              <p className="text-xs text-slate-300 mt-1">
                {prefersReducedMotion
                  ? 'High-contrast static architectural blueprint enabled based on system reduced-motion preference.'
                  : 'Standard 2D architectural blueprint view enabled for your device.'}
              </p>
              <div className="mt-4 p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-left text-xs space-y-1.5">
                <div className="font-semibold text-sky-400">Current Phase: {stages[stage - 1].name}</div>
                <div className="text-slate-400">{stages[stage - 1].subtitle}</div>
                <div className="text-slate-400 text-[11px]">Includes precision laser alignment, NBC 2016 safety codes, and 100% supervised execution.</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Futuristic Ambient Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-500/10 via-transparent to-slate-950/80 z-10" />

      {/* Floating 3D Stage Scrubbing Control Panel */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 w-[94%] max-w-2xl px-4 py-3 rounded-2xl bg-[#071c36]/90 backdrop-blur-md border border-slate-700/80 shadow-2xl">
        <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
          <span className="flex items-center gap-1.5 font-semibold text-sky-400">
            <Sliders className="w-3.5 h-3.5" />
            <span>Interactive Construction Stages:</span>
          </span>
          <button
            onClick={() => setIsExploded(!isExploded)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
              isExploded
                ? 'bg-sky-500 text-slate-950 font-bold'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <Layers className="w-3 h-3" />
            <span>{isExploded ? 'Collapsed View' : 'Exploded View'}</span>
          </button>
        </div>

        {/* 4 Stage Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {stages.map((s) => (
            <button
              key={s.id}
              onClick={() => setStage(s.id)}
              className={`p-2 rounded-xl text-left transition-all ${
                stage === s.id
                  ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-900/40 font-bold scale-[1.02]'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <div className="text-[10px] uppercase tracking-wider opacity-80">Stage 0{s.id}</div>
              <div className="text-xs truncate">{s.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Semantic Crawlable Hero Content Overlay */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-12 pb-32 sm:pb-36 pointer-events-none">
        <div className="max-w-xl pointer-events-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-500/30 text-sky-300 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span>Delhi NCR Premier 3D Construction & MEP Platform</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Building The Future of Living Across{' '}
            <span className="bg-gradient-to-r from-sky-400 via-blue-400 to-teal-300 bg-clip-text text-transparent">
              Delhi NCR
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed drop-shadow-md">
            Experience end-to-end luxury civil construction, whole-home interior transformations, architectural tiling, and certified MEP solutions with transparent BOQ pricing and 3D precision engineering.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={companyConfig.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-xl shadow-emerald-950/50 transition-all hover:scale-105"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Get Instant 3D BOQ</span>
            </a>

            <a
              href={companyConfig.phone.callingUri}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-white font-semibold text-sm border border-slate-700/80 backdrop-blur-md transition-all hover:scale-105"
            >
              <Phone className="w-4 h-4 text-sky-400" />
              <span>{companyConfig.phone.display}</span>
            </a>
          </div>

          {/* Key Value Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-4 text-xs text-slate-300">
            <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>15 Core Categories</span>
            </div>
            <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>16 Preserved Rates</span>
            </div>
            <div className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm col-span-2 sm:col-span-1">
              <HardHat className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>NBC 2016 Compliant</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive 3D Camera Hint */}
      <div className="hidden lg:flex absolute top-6 right-6 z-20 items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/70 border border-slate-800 text-[11px] text-slate-400 backdrop-blur-md pointer-events-none">
        <Eye className="w-3.5 h-3.5 text-sky-400" />
        <span>Click &amp; drag 3D model to rotate • Scroll to zoom</span>
      </div>
    </section>
  );
}
