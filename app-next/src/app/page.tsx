import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import PhotographicHero from '../components/hero/PhotographicHero';
import BeforeAfterSlider from '../components/ui/BeforeAfterSlider';
import InspirationGallery from '../components/gallery/InspirationGallery';
import EnquiryForm from '../components/ui/EnquiryForm';
import { servicesData } from '../data/servicesData';
import { locationsData } from '../data/locationsData';
import { plumbingServicesData } from '../data/plumbingServicesData';
import {
  Building2,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  HardHat,
  MapPin,
  Clock,
  Layers,
  Wrench,
  Award
} from 'lucide-react';

export default function Home() {
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'MA Enterprises',
    url: 'https://maenterprises.in',
    description: 'Premier construction, renovation, interior design and turnkey MEP engineering platform in Delhi NCR.',
  };

  return (
    <div className="bg-[#FAF9F6] text-slate-900 selection:bg-amber-500 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      {/* 1. PHOTOGRAPHIC LUXURY HERO WITH OPTIONAL 3D MODEL ACCENT */}
      <PhotographicHero />

      {/* 2. VALUE PROPOSITION STRIP */}
      <section className="bg-slate-950 text-white py-6 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="p-3 border-r border-slate-800 last:border-none">
            <div className="text-2xl sm:text-3xl font-black text-amber-400">15</div>
            <div className="text-xs text-slate-300 font-medium">Core Construction Verticals</div>
          </div>
          <div className="p-3 border-r border-slate-800 last:border-none">
            <div className="text-2xl sm:text-3xl font-black text-emerald-400">16</div>
            <div className="text-xs text-slate-300 font-medium">Preserved Plumbing Rates</div>
          </div>
          <div className="p-3 border-r border-slate-800 last:border-none">
            <div className="text-2xl sm:text-3xl font-black text-sky-400">100%</div>
            <div className="text-xs text-slate-300 font-medium">Itemized Transparent BOQ</div>
          </div>
          <div className="p-3">
            <div className="text-2xl sm:text-3xl font-black text-teal-400">NBC 2016</div>
            <div className="text-xs text-slate-300 font-medium">Safety Standard Execution</div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE BEFORE & AFTER TRANSFORMATION SLIDER */}
      <section className="max-w-7xl mx-auto px-4 py-16 sm:py-20">
        <BeforeAfterSlider
          beforeImage="/assets/renovation-before.jpg"
          afterImage="/assets/renovation-after.jpg"
          beforeLabel="Raw Structural & MEP Phase"
          afterLabel="Turnkey Completed Luxury Finish"
          title="Turnkey Architectural Transformation"
          description="Slide across to witness how MA Enterprises transforms raw concrete framing and concealed piping into luxury finished residences across Delhi NCR."
        />
      </section>

      {/* 4. ALL 15 BUSINESS SERVICE CATEGORIES WITH LARGE PHOTOGRAPHS */}
      <section id="services" className="max-w-7xl mx-auto px-4 py-16 border-t border-slate-200">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-900 text-xs font-bold">
            <Building2 className="w-3.5 h-3.5 text-amber-700" />
            <span>Complete Engineering Directory</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            15 Specialized Construction &amp; Renovation Verticals
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto">
            From foundation civil works and bespoke apartment interiors to high-precision tiling and certified plumbing engineering. Explore dedicated scopes, material standards, and BOQ estimates:
          </p>
        </div>

        {/* 15 Services Photographic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((svc) => (
            <div
              key={svc.id}
              className="group bg-white rounded-3xl border border-slate-200/80 hover:border-amber-500 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Large Authentic Photographic Header */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                  <Image
                    src={svc.heroImage}
                    alt={`${svc.title} by MA Enterprises in Delhi NCR`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                  <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/20 text-[11px] font-bold text-amber-300 uppercase tracking-wider">
                    {svc.categoryTag}
                  </div>

                  <div className="absolute top-3.5 right-3.5 w-7 h-7 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-white font-mono text-xs flex items-center justify-center font-bold">
                    #{svc.number}
                  </div>

                  <div className="absolute bottom-3 left-4 right-4">
                    <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                      {svc.title}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 space-y-4">
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {svc.shortDesc}
                  </p>

                  {/* Features Checklist */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    {svc.features.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer with Price Policy & Link */}
              <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Rate Policy:</span>
                  <span className="text-xs font-extrabold text-slate-900">
                    {svc.id === 'plumbing' ? 'From ₹399 (16 Sub-rates)' : svc.pricing.startingPrice}
                  </span>
                </div>

                <Link
                  href={`/services/${svc.slug}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 group-hover:bg-amber-600 text-white text-xs font-bold transition-all group-hover:translate-x-0.5"
                >
                  <span>Explore Scope</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CURATED ARCHITECTURAL INSPIRATION GALLERY */}
      <InspirationGallery />

      {/* 6. PRESERVED 16 PLUMBING SERVICES SHOWCASE */}
      <section className="bg-gradient-to-br from-[#07111e] via-[#0b1c30] to-[#07111e] text-white py-16 sm:py-20 px-4">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800 pb-8">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">
                <Wrench className="w-3.5 h-3.5" />
                <span>100% Rate Card Preserved</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Master Plumbing &amp; Sanitary Solutions
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                All 16 specialized plumbing services from the original live platform, featuring certified technicians, acoustic leak detection, booster pumps, and guaranteed warranties.
              </p>
            </div>

            <Link
              href="/services/plumbing-services"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider transition-all hover:scale-105 shrink-0 shadow-lg shadow-amber-950/40"
            >
              <span>View All 16 Rate Cards &amp; Specs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 16 Services Grid Preview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {plumbingServicesData.map((p) => (
              <div
                key={p.id}
                className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-400/60 transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-mono text-amber-400 font-bold">#0{p.id}</span>
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-semibold text-[10px]">
                      {p.tag}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-white line-clamp-2">
                    {p.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 line-clamp-2">
                    {p.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-black text-amber-400">
                    {p.pricing.starting}
                  </span>
                  <Link
                    href="/services/plumbing-services"
                    className="text-[11px] text-slate-300 hover:text-white font-medium transition-colors"
                  >
                    Rates &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DELHI NCR REGIONAL HUBS */}
      <section id="locations" className="max-w-7xl mx-auto px-4 py-16 sm:py-20">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-900 text-xs font-bold">
            <MapPin className="w-3.5 h-3.5 text-emerald-700" />
            <span>Dedicated Regional Hubs</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Serving Delhi NCR With Localized Teams
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            We maintain dedicated engineering teams, transport vans, and equipment stations across each major Delhi NCR corridor. Explore localized sector coverage:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {locationsData.map((loc) => (
            <div
              key={loc.slug}
              className="bg-white rounded-3xl border border-slate-200/90 hover:border-emerald-500 shadow-sm hover:shadow-xl transition-all p-6 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">{loc.city}</h3>
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-emerald-700 px-2.5 py-0.5 rounded-md bg-emerald-50">
                  {loc.region}
                </span>
                <p className="text-xs text-slate-600 line-clamp-3">
                  {loc.description}
                </p>

                <div className="space-y-1 pt-2">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Core Corridors:
                  </div>
                  {loc.featuredAreas.slice(0, 2).map((area, idx) => (
                    <div key={idx} className="text-xs text-slate-700 truncate">
                      • {area}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <Link
                  href={`/locations/${loc.slug}`}
                  className="flex items-center justify-between text-xs font-bold text-emerald-600 hover:text-emerald-700"
                >
                  <span>Explore {loc.city} Hub</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. INTERACTIVE PROJECT INQUIRY & BOQ DESK */}
      <section className="bg-slate-900 text-white py-16 sm:py-20 px-4 border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">
              <HardHat className="w-3.5 h-3.5" />
              <span>Direct Site Inspection Booking</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Ready to Start Your Construction or Renovation?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Book a certified on-site inspection across Noida, Greater Noida, Ghaziabad, or Delhi. Our site engineers conduct precise laser measurements, inspect MEP conduits, and prepare an itemized BOQ with specified material brands.
            </p>

            <div className="space-y-3 pt-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% On-Site Inspection Fee Adjusted in Project BOQ</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Direct WhatsApp Lead Dispatch to Supervising Engineer</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Written Warranty Cards on Specialized Workmanship</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* 9. ENGINEERING STANDARDS & SAFETY GOVERNANCE */}
      <section className="bg-slate-100/70 py-16 sm:py-20 px-4 border-t border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
              <Award className="w-4 h-4" />
              <span>Safety &amp; Compliance Standards</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Why Homeowners &amp; Developers Choose MA Enterprises
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We reject arbitrary estimation and substandard materials. Every project is engineered following National Building Code (NBC 2016) specifications, high-grade solvent welding, laser level checks, and rigorous quality sign-offs.
            </p>

            <div className="space-y-3 pt-2 text-xs">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong>Itemized BOQ with Specified Brands:</strong> No hidden costs or unverified price escalations during mid-project execution.
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong>Laser Alignment &amp; Dynamic Testing:</strong> Zero-hollow tile installation, hydro-tested CPVC conduits, and electronic leakage checks.
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong>Strict Delhi NCR Operational Boundaries:</strong> Focused strictly on Noida, Greater Noida, Ghaziabad, and Delhi for rapid same-day response.
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
              <HardHat className="w-8 h-8 text-amber-600" />
              <h4 className="font-bold text-sm text-slate-900">Certified Site Engineers</h4>
              <p className="text-xs text-slate-600">Daily on-site supervision, structural load calculations, and society permission support.</p>
            </div>
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
              <ShieldCheck className="w-8 h-8 text-emerald-600" />
              <h4 className="font-bold text-sm text-slate-900">Written Service Warranty</h4>
              <p className="text-xs text-slate-600">Manufacturer warranty backing (up to 10 years on select membranes) and 1-year workmanship guarantee.</p>
            </div>
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
              <Clock className="w-8 h-8 text-sky-600" />
              <h4 className="font-bold text-sm text-slate-900">Rapid Inspection Response</h4>
              <p className="text-xs text-slate-600">Site engineer visit within 2–4 hours across Noida, Gr. Noida, Ghaziabad &amp; Delhi.</p>
            </div>
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
              <Layers className="w-8 h-8 text-teal-600" />
              <h4 className="font-bold text-sm text-slate-900">3D Architectural Planning</h4>
              <p className="text-xs text-slate-600">Visualise MEP conduit runs, false ceiling lighting, and tile layouts before execution.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
