'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { companyConfig } from '../../data/companyConfig';
import {
  Phone,
  MessageCircle,
  Sparkles,
  Box,
  MapPin,
  Clock
} from 'lucide-react';

const ArchitecturalCanvas = dynamic(() => import('../3d/ArchitecturalCanvas'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950/80 text-sky-400 gap-2">
      <div className="w-8 h-8 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-[10px] uppercase font-mono tracking-widest">Loading 3D BIM Model...</p>
    </div>
  )
});

export default function PhotographicHero() {
  const [show3dModel, setShow3dModel] = useState<boolean>(false);
  const [stage, setStage] = useState<number>(4);
  const [isExploded, setIsExploded] = useState<boolean>(false);

  return (
    <section className="relative w-full min-h-[640px] lg:min-h-[760px] flex items-center bg-[#07111e] text-white overflow-hidden border-b border-slate-800">
      {/* 1. Full-Width Luxury Architecture Photographic Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/luxury-villa-hero.jpg"
          alt="Luxury Architecture & Indian Villa Construction by MA Enterprises"
          fill
          priority
          sizes="100vw"
          className={`object-cover object-center transition-all duration-1000 ${
            show3dModel ? 'opacity-20 blur-sm scale-105' : 'opacity-85 scale-100'
          }`}
        />
        {/* Architectural Vignette Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#060e18]/95 via-[#060e18]/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060e18] via-transparent to-[#060e18]/40 z-10" />
      </div>

      {/* 2. Optional Interactive 3D Enhancement Layer (Overlaid on demand or in floating preview) */}
      {show3dModel && (
        <div className="absolute inset-0 z-20 flex items-center justify-end p-4 lg:p-12 pointer-events-auto">
          <div className="w-full lg:w-1/2 h-[520px] rounded-3xl overflow-hidden bg-slate-950/90 border border-sky-500/30 shadow-2xl backdrop-blur-xl relative flex flex-col">
            <div className="px-4 py-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-xs">
              <span className="font-bold text-sky-400 flex items-center gap-1.5">
                <Box className="w-4 h-4" />
                <span>Interactive 3D Architectural Model</span>
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsExploded(!isExploded)}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-[11px] font-semibold"
                >
                  {isExploded ? 'Collapse' : 'Exploded View'}
                </button>
                <button
                  onClick={() => setShow3dModel(false)}
                  className="px-2.5 py-1 rounded-lg bg-red-950/60 text-red-300 hover:bg-red-900 text-[11px] font-semibold"
                >
                  Close 3D View ✕
                </button>
              </div>
            </div>

            <div className="flex-grow relative">
              <ArchitecturalCanvas stage={stage} isExploded={isExploded} />
            </div>

            {/* Stage Selector in 3D Modal */}
            <div className="p-3 bg-slate-900/90 border-t border-slate-800 grid grid-cols-4 gap-1.5 text-[11px]">
              {[1, 2, 3, 4].map((s) => (
                <button
                  key={s}
                  onClick={() => setStage(s)}
                  className={`py-1 px-2 rounded-lg text-center font-bold transition-colors ${
                    stage === s
                      ? 'bg-sky-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  Stage 0{s}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. Hero Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-6">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-amber-300 text-xs font-bold tracking-wide backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span className="uppercase tracking-widest text-[11px]">Architectural Excellence • Luxury Interiors • MEP Solutions</span>
          </div>

          {/* Primary Hero H1 Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1]">
            Turnkey Construction &amp; Luxury Renovation Across{' '}
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 bg-clip-text text-transparent">
              Delhi NCR
            </span>
          </h1>

          {/* Hero Subtitle */}
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl font-normal drop-shadow-sm">
            From modern villa construction and bespoke apartment interiors to large-format tiling and certified plumbing engineering. Transparent BOQ pricing, authentic materials, and supervised execution.
          </p>

          {/* Primary Call-to-Actions */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href={companyConfig.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-sm shadow-xl shadow-emerald-950/50 transition-all hover:scale-105"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book Free Site Consultation</span>
            </a>

            <a
              href={companyConfig.phone.callingUri}
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/25 backdrop-blur-md transition-all hover:scale-105"
            >
              <Phone className="w-4 h-4 text-sky-400" />
              <span>Call: {companyConfig.phone.display}</span>
            </a>

            {/* 3D Enhancement Toggle Button */}
            <button
              onClick={() => setShow3dModel(!show3dModel)}
              className="inline-flex items-center gap-2 px-5 py-4 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-sky-400 font-bold text-sm border border-sky-500/30 backdrop-blur-md transition-all hover:scale-105"
            >
              <Box className="w-4 h-4 text-sky-400" />
              <span>{show3dModel ? 'Hide 3D Model' : 'View 3D BIM Model'}</span>
            </button>
          </div>

          {/* Key Value Proof Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/10 text-xs">
            <div className="space-y-0.5">
              <span className="text-amber-400 font-extrabold text-lg block">15</span>
              <span className="text-slate-300 font-medium">Core Verticals</span>
            </div>
            <div className="space-y-0.5">
              <span className="text-emerald-400 font-extrabold text-lg block">16</span>
              <span className="text-slate-300 font-medium">Preserved Plumbing Rates</span>
            </div>
            <div className="space-y-0.5">
              <span className="text-sky-400 font-extrabold text-lg block">100%</span>
              <span className="text-slate-300 font-medium">Transparent BOQ</span>
            </div>
            <div className="space-y-0.5">
              <span className="text-teal-400 font-extrabold text-lg block">NBC 2016</span>
              <span className="text-slate-300 font-medium">Safety Standard</span>
            </div>
          </div>
        </div>

        {/* Floating Architectural Inspiration Preview Card */}
        <div className="hidden lg:block lg:col-span-4">
          <div className="p-5 rounded-3xl bg-slate-950/60 backdrop-blur-xl border border-white/15 shadow-2xl space-y-4">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10">
              <Image
                src="/assets/interior-living-room.jpg"
                alt="Luxury Living Room Interior Renovation"
                fill
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-slate-950/70 backdrop-blur-md border border-white/10 text-xs flex items-center justify-between">
                <div>
                  <span className="font-bold text-white block">Turnkey Interior Design</span>
                  <span className="text-[10px] text-slate-300">Noida Expressway Villa</span>
                </div>
                <span className="text-amber-400 text-xs font-bold">Explore &rarr;</span>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Serving Noida, Gr. Noida, Ghaziabad &amp; Delhi</span>
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>2–4 Hr Same-Day Inspection Available</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
