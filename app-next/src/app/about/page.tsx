import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';
import { companyConfig } from '../../data/companyConfig';
import {
  Building2,
  ShieldCheck,
  CheckCircle2,
  HardHat,
  MapPin,
  Sparkles,
  MessageCircle,
  FileCheck
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us | Turnkey Construction & Renovation in Delhi NCR',
  description:
    'Learn about MA Enterprises, a premier construction, renovation, and MEP subcontractor based in Begampur, Greater Noida, serving Noida, Ghaziabad, and Delhi.',
  alternates: {
    canonical: 'https://maenterprises.in/about',
  },
  openGraph: {
    title: 'About MA Enterprises | Engineering & Renovation Contractors',
    description:
      'Premier building construction, apartment renovation, interior design, and MEP subcontracting across Delhi NCR.',
    url: 'https://maenterprises.in/about',
    siteName: 'MA Enterprises',
    images: [
      {
        url: '/assets/about-building-hd.jpg',
        width: 1200,
        height: 800,
        alt: 'MA Enterprises Engineering Leadership',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About MA Enterprises | Construction & Renovation Contractor',
    description:
      'Premier building construction, apartment renovation, and MEP engineering in Delhi NCR.',
    images: ['/assets/about-building-hd.jpg'],
  },
};

export default function AboutPage() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: companyConfig.name,
    legalName: companyConfig.legalName,
    telephone: companyConfig.phone.primary,
    url: 'https://maenterprises.in',
    logo: 'https://maenterprises.in/assets/logo-hd.png',
    image: 'https://maenterprises.in/assets/about-building-hd.jpg',
    description:
      'Turnkey construction, luxury residential renovation, architectural interiors, and certified MEP subcontracting across Delhi NCR.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Begampur',
      addressLocality: 'Greater Noida',
      addressRegion: 'Uttar Pradesh',
      postalCode: '201306',
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'City', name: 'Noida' },
      { '@type': 'City', name: 'Greater Noida' },
      { '@type': 'City', name: 'Ghaziabad' },
      { '@type': 'City', name: 'Delhi' },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />

      <Breadcrumbs
        items={[
          { name: 'About Us', url: '/about' },
        ]}
      />

      {/* Hero Section */}
      <section className="relative bg-slate-950 text-white py-16 sm:py-24 px-4 overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/about-building-hd.jpg"
            alt="MA Enterprises Construction & Renovation Engineering"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-transparent z-10" />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold">
              <Building2 className="w-3.5 h-3.5" />
              <span>Company Profile &amp; Engineering Standards</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Engineering Trust, Craftsmanship &amp; Architectural Precision
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Headquartered in Begampur, Greater Noida, MA Enterprises is a full-service construction, renovation, and MEP contracting firm. We deliver turnkey architectural solutions across Noida, Greater Noida, Ghaziabad, and Delhi NCR.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>Headquarters: Begampur, Greater Noida</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Transparent Itemized BOQ Policy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 py-16 space-y-16">
        {/* Our Foundation & Core Mission */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Our Operational Philosophy
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Eliminating Uncertainty From Construction &amp; Renovation
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Construction and home improvement in Delhi NCR have long suffered from arbitrary quoting, hidden price escalations, and unverified workmanship. MA Enterprises was built to replace ambiguity with certified engineering rigour.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Whether building an independent luxury villa in Greater Noida, remodeling a high-rise apartment in Noida Expressway, or executing heavy MEP infrastructure in Delhi, every project is anchored by a detailed Bill of Quantities (BOQ), specified brand materials, and daily site supervision.
            </p>

            <div className="space-y-2.5 pt-2 text-xs text-slate-700">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>No Unverified Escapes:</strong> Every material brand and rate is committed in writing before breaking ground.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Laser Precision:</strong> We employ laser-level compaction, acoustic leak detectors, and digital moisture meters.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Strict Regional Focus:</strong> Serving only confirmed Delhi NCR territories ensures rapid on-site engineer deployment.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
              <div className="text-3xl font-black text-amber-600">15</div>
              <h3 className="font-bold text-sm text-slate-900">Engineering Verticals</h3>
              <p className="text-xs text-slate-500">From structural civil work to bespoke interiors and waterproofing.</p>
            </div>
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
              <div className="text-3xl font-black text-emerald-600">16</div>
              <h3 className="font-bold text-sm text-slate-900">Preserved Plumbing Rates</h3>
              <p className="text-xs text-slate-500">Complete specialized sanitary rate cards with transparent labor and turnkey tiers.</p>
            </div>
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
              <div className="text-3xl font-black text-sky-600">4</div>
              <h3 className="font-bold text-sm text-slate-900">NCR Service Hubs</h3>
              <p className="text-xs text-slate-500">Dedicated mobile teams across Noida, Greater Noida, Ghaziabad, and Delhi.</p>
            </div>
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
              <div className="text-3xl font-black text-teal-600">NBC</div>
              <h3 className="font-bold text-sm text-slate-900">Safety Adherence</h3>
              <p className="text-xs text-slate-500">Execution adhering to National Building Code (NBC 2016) guidelines.</p>
            </div>
          </div>
        </section>

        {/* 4 Pillars of Execution */}
        <section className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-sm space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Our 4 Pillars of Construction Excellence
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              How we ensure high quality, on-time delivery, and structural safety across every residential and commercial contract.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-slate-200/80 space-y-2">
              <FileCheck className="w-7 h-7 text-amber-600" />
              <h3 className="font-bold text-sm text-slate-900">Itemized BOQ</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Clear scope, material brands, and unit rates established before starting. Zero surprise costs.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-slate-200/80 space-y-2">
              <HardHat className="w-7 h-7 text-emerald-600" />
              <h3 className="font-bold text-sm text-slate-900">Site Engineering</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Supervised execution by experienced site supervisors with milestone inspection sign-offs.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-slate-200/80 space-y-2">
              <Sparkles className="w-7 h-7 text-sky-600" />
              <h3 className="font-bold text-sm text-slate-900">3D Planning</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Interactive material simulation and architectural layouts so you visualize finishes before purchasing.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-slate-200/80 space-y-2">
              <ShieldCheck className="w-7 h-7 text-teal-600" />
              <h3 className="font-bold text-sm text-slate-900">Written Warranties</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Written workmanship warranty cards backed by certified manufacturer material specifications.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="bg-gradient-to-r from-slate-950 via-[#07111e] to-slate-950 text-white p-8 sm:p-10 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Planning a Project in Delhi NCR?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Speak directly with an engineer or book an on-site inspection for accurate measurements and itemized BOQ.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all"
            >
              Contact Engineering Desk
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
