'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Sparkles } from 'lucide-react';

interface GalleryItem {
  id: number;
  category: 'architecture' | 'interiors' | 'finishes' | 'mep';
  title: string;
  scope: string;
  image: string;
  tag: string;
}

const galleryData: GalleryItem[] = [
  {
    id: 1,
    category: 'architecture',
    title: 'Modern Indian Villa Architecture',
    scope: 'RCC Framed Structure • High-Ceiling Elevations • Turnkey Construction',
    image: '/assets/luxury-villa-exterior.jpg',
    tag: 'Villa Architecture'
  },
  {
    id: 2,
    category: 'interiors',
    title: 'Contemporary Luxury Living Room',
    scope: 'Bespoke Wall Paneling • Concealed Cove Lighting • Custom Acoustic Styling',
    image: '/assets/interior-living-room.jpg',
    tag: 'Interior Living'
  },
  {
    id: 3,
    category: 'finishes',
    title: 'Italian Marble & Large-Format Porcelain Tiling',
    scope: '4x2 & 6x4 Vitrified Slabs • Precision Laser Leveling • Zero-Stain Epoxy',
    image: '/assets/tile-marble-luxury.jpg',
    tag: 'Floor & Wall Tiling'
  },
  {
    id: 4,
    category: 'interiors',
    title: 'Turnkey Modular Kitchen Fitout',
    scope: 'Marine-Grade BWP Ply • Soft-Close Hardware • Quartz Countertop & RO Plumbing',
    image: '/assets/modular-kitchen.jpg',
    tag: 'Modular Kitchen'
  },
  {
    id: 5,
    category: 'interiors',
    title: 'Master Bedroom Architectural Accent Suite',
    scope: 'Acoustic Headboard Wall • Concealed Wardrobes • Warm Ambient Lighting',
    image: '/assets/luxury-bedroom.jpg',
    tag: 'Bedroom Styling'
  },
  {
    id: 6,
    category: 'finishes',
    title: 'Luxury Bathroom Suite & Sanitary Fitting',
    scope: 'Wall-Hung Commode • Thermostatic Rain Shower Diverter • Countertop Vanity',
    image: '/assets/luxury-bathroom-suite.jpg',
    tag: 'Sanitary & Bath'
  },
  {
    id: 7,
    category: 'finishes',
    title: 'Architectural False Ceiling & Magnetic Track Lights',
    scope: 'Saint-Gobain Gyproc • Zero-Sag Framing • Linear LED Lighting Integration',
    image: '/assets/false-ceiling-lighting.jpg',
    tag: 'False Ceiling'
  },
  {
    id: 8,
    category: 'architecture',
    title: 'Terrace Garden Pergola & Cool-Roofing',
    scope: 'Waterproof Terrace Bed • MS Pergola Frame • Reflective Thermal Coating',
    image: '/assets/terrace-pergola.jpg',
    tag: 'Terrace & Roof'
  }
];

export default function InspirationGallery() {
  const [filter, setFilter] = useState<'all' | 'architecture' | 'interiors' | 'finishes'>('all');

  const filteredItems = filter === 'all'
    ? galleryData
    : galleryData.filter((item) => item.category === filter);

  return (
    <section className="max-w-7xl mx-auto px-4 py-16 sm:py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-amber-200 text-amber-900 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            <span>Design Standards &amp; Architectural Inspiration</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Curated Inspiration for Delhi NCR Residences
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Explore design concepts, craftsmanship benchmarks, and material finishes engineered by MA Enterprises across modern villas, apartments, and commercial spaces.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl border border-slate-200/80 text-xs">
          <button
            onClick={() => setFilter('all')}
            className={`px-3.5 py-1.5 rounded-xl font-bold transition-all ${
              filter === 'all'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Work
          </button>
          <button
            onClick={() => setFilter('architecture')}
            className={`px-3.5 py-1.5 rounded-xl font-bold transition-all ${
              filter === 'architecture'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Architecture &amp; Villas
          </button>
          <button
            onClick={() => setFilter('interiors')}
            className={`px-3.5 py-1.5 rounded-xl font-bold transition-all ${
              filter === 'interiors'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Living &amp; Kitchens
          </button>
          <button
            onClick={() => setFilter('finishes')}
            className={`px-3.5 py-1.5 rounded-xl font-bold transition-all ${
              filter === 'finishes'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tiling &amp; Finishes
          </button>
        </div>
      </div>

      {/* Responsive Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 shadow-md hover:shadow-2xl transition-all duration-500 flex flex-col justify-end aspect-[4/5]"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            {/* Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

            <div className="relative z-10 p-5 space-y-2 text-white">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                {item.tag}
              </span>
              <h4 className="text-base font-bold leading-snug group-hover:text-amber-300 transition-colors">
                {item.title}
              </h4>
              <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed">
                {item.scope}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <p className="text-xs text-slate-600 italic">
          * Images showcase architectural specifications, material grades, and design standards executed by MA Enterprises across Delhi NCR.
        </p>
      </div>
    </section>
  );
}
