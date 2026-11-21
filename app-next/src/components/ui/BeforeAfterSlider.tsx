'use client';

import React, { useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import { SlidersHorizontal, Sparkles } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  title?: string;
  description?: string;
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Before: Structural & Raw MEP',
  afterLabel = 'After: Turnkey Luxury Finish',
  title = 'Real Renovation Transformation',
  description = 'Drag the slider to reveal the foundation-to-luxury transformation delivered by MA Enterprises.'
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  }, [handleMove]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  }, [isDragging, handleMove]);

  return (
    <div className="w-full max-w-5xl mx-auto space-y-4">
      {title && (
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Architectural Evolution</span>
            </span>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">{title}</h3>
            {description && <p className="text-xs text-slate-600 mt-0.5">{description}</p>}
          </div>
          <div className="hidden sm:flex items-center gap-1 text-[11px] font-semibold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
            <SlidersHorizontal className="w-3 h-3" />
            <span>Interactive Before / After</span>
          </div>
        </div>
      )}

      {/* Slider Container */}
      <div
        ref={containerRef}
        className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl border border-slate-200 select-none cursor-ew-resize bg-slate-900"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* AFTER IMAGE (Bottom Layer - Revealed) */}
        <div className="absolute inset-0">
          <Image
            src={afterImage}
            alt="Completed Luxury Villa Transformation"
            fill
            sizes="(max-width: 1200px) 100vw, 1200px"
            className="object-cover"
            priority
          />
          <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md border border-white/20 text-emerald-400 font-extrabold text-[11px] uppercase tracking-wider">
            {afterLabel}
          </div>
        </div>

        {/* BEFORE IMAGE (Top Layer - Clipped with GPU-accelerated clipPath) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <Image
            src={beforeImage}
            alt="Raw Construction & Renovation In Progress"
            fill
            sizes="(max-width: 1200px) 100vw, 1200px"
            className="object-cover"
            priority
          />
          <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md border border-white/20 text-amber-400 font-extrabold text-[11px] uppercase tracking-wider">
            {beforeLabel}
          </div>
        </div>

        {/* Vertical Divider Line with Grab Handle */}
        <div
          className="absolute top-0 bottom-0 z-20 w-1 bg-white shadow-[0_0_15px_rgba(0,0,0,0.6)] cursor-ew-resize flex items-center justify-center -ml-0.5"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="w-9 h-9 rounded-full bg-white text-slate-900 shadow-xl flex items-center justify-center border-2 border-amber-500">
            <SlidersHorizontal className="w-4 h-4 text-slate-800" />
          </div>
        </div>
      </div>
    </div>
  );
}
