import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';
import InspirationGallery from '../../components/gallery/InspirationGallery';
import { companyConfig } from '../../data/companyConfig';
import {
  Camera,
  MessageCircle
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Architectural Gallery & Design Portfolio',
  description:
    'Explore curated architectural designs, luxury Indian villa elevations, contemporary living rooms, modular kitchens, and Italian marble finishes across Delhi NCR.',
  alternates: {
    canonical: 'https://maenterprises.in/gallery',
  },
  openGraph: {
    title: 'Architectural Gallery & Design Standards | MA Enterprises',
    description:
      'Curated residential and commercial architectural inspiration, modular interiors, and tiling craftsmanship across Delhi NCR.',
    url: 'https://maenterprises.in/gallery',
    siteName: 'MA Enterprises',
    images: [
      {
        url: '/assets/luxury-villa-hero.jpg',
        width: 1200,
        height: 800,
        alt: 'MA Enterprises Architectural Gallery',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Architectural Gallery | MA Enterprises Delhi NCR',
    description:
      'Curated residential and commercial design inspiration across Noida, Greater Noida, Ghaziabad, and Delhi.',
    images: ['/assets/luxury-villa-hero.jpg'],
  },
};

export default function GalleryPage() {
  const gallerySchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'MA Enterprises Architectural Inspiration Gallery',
    url: 'https://maenterprises.in/gallery',
    description:
      'Curated architectural design standards, luxury villa elevations, contemporary interiors, and craftsmanship benchmarks across Delhi NCR.',
    publisher: {
      '@type': 'HomeAndConstructionBusiness',
      name: companyConfig.name,
      telephone: companyConfig.phone.primary,
      url: 'https://maenterprises.in',
    },
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }}
      />

      <Breadcrumbs
        items={[
          { name: 'Architectural Gallery', url: '/gallery' },
        ]}
      />

      {/* Header */}
      <section className="bg-gradient-to-b from-slate-950 via-[#07111e] to-slate-950 text-white py-14 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold">
            <Camera className="w-3.5 h-3.5" />
            <span>Design Portfolio &amp; Inspiration</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Architectural Craftsmanship &amp; Finish Standards
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Browse our curated showcase of modern villa elevations, luxury living spaces, bespoke modular kitchens, and large-format porcelain tile installations across Delhi NCR.
          </p>
        </div>
      </section>

      {/* Main Showcase Section */}
      <div className="max-w-7xl mx-auto px-4 py-16 space-y-16">
        <InspirationGallery />

        {/* Transparency & Craftsmanship Standards */}
        <section className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                Design Integrity Pledge
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                How We Deliver Every Architectural Standard
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold shrink-0">
              100% Itemized BOQ Execution
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            All photography and 3D architectural mockups displayed in this gallery represent our design standards and finishing benchmarks. We believe in complete transparency: project specifications, exact material brands (e.g. Kajaria, Saint-Gobain, Asian Paints, Jaquar), and labor rates are documented in an itemized BOQ tailored to your specific site dimensions.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
            <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-slate-200/80 space-y-1.5">
              <div className="font-bold text-slate-900">1. On-Site Measurement</div>
              <p className="text-slate-500 leading-relaxed">
                Laser measurement scan of room dimensions, floor gradients, and moisture levels.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-slate-200/80 space-y-1.5">
              <div className="font-bold text-slate-900">2. 3D Finish Selection</div>
              <p className="text-slate-500 leading-relaxed">
                Explore Italian marble, granite, and Royale wall palettes before procuring materials.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-slate-200/80 space-y-1.5">
              <div className="font-bold text-slate-900">3. Certified Execution</div>
              <p className="text-slate-500 leading-relaxed">
                Daily site engineer supervision adhering to NBC 2016 safety and vibration compaction.
              </p>
            </div>
          </div>
        </section>

        {/* Consultation Call to Action */}
        <section className="bg-gradient-to-r from-slate-950 via-[#07111e] to-slate-950 text-white p-8 sm:p-10 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Ready to Bring These Finishes to Your Space?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Book a certified on-site inspection across Noida, Greater Noida, Ghaziabad, or Delhi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all"
            >
              Book Site Survey
            </Link>
            <a
              href={companyConfig.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Consultation</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
