import React from 'react';
import Link from 'next/link';
import { companyConfig } from '../data/companyConfig';
import { servicesData } from '../data/servicesData';
import { locationsData } from '../data/locationsData';
import { plumbingServicesData } from '../data/plumbingServicesData';
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  HardHat,
  AlertTriangle
} from 'lucide-react';

export default function Footer() {
  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: companyConfig.name,
    legalName: companyConfig.legalName,
    telephone: companyConfig.phone.primary,
    url: 'https://maenterprises.in',
    logo: 'https://maenterprises.in/assets/logo-hd.png',
    image: 'https://maenterprises.in/assets/hero-plumber-hd.jpg',
    description: 'Premier construction, renovation, interior design and turnkey MEP engineering platform serving Delhi NCR (Noida, Greater Noida, Ghaziabad, and Delhi).',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Begampur',
      addressLocality: 'Greater Noida',
      addressRegion: 'Uttar Pradesh',
      postalCode: '201306',
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '28.4744',
      longitude: '77.5040'
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday'
        ],
        opens: '08:00',
        closes: '20:00'
      }
    ],
    areaServed: [
      { '@type': 'City', name: 'Noida' },
      { '@type': 'City', name: 'Greater Noida' },
      { '@type': 'City', name: 'Ghaziabad' },
      { '@type': 'City', name: 'Delhi' }
    ],
    priceRange: '₹₹ - Available after site inspection / BOQ'
  };

  return (
    <footer className="bg-[#030e1d] text-slate-300 text-sm border-t border-slate-800">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />

      {/* Top Pre-Footer CTA */}
      <div className="bg-gradient-to-r from-blue-900/60 via-[#062042] to-blue-900/60 border-b border-slate-800/80 py-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold mb-2">
              <HardHat className="w-3.5 h-3.5" />
              <span>Turnkey Construction & MEP Solutions</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Ready to Build or Renovate in Delhi NCR?
            </h2>
            <p className="text-slate-400 text-sm max-w-xl mt-1">
              Connect with our structural engineers and master technicians for transparent BOQ estimates, 3D architectural visualisations, and certified execution.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={companyConfig.phone.callingUri}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 text-white font-bold text-sm border border-slate-700 transition-all hover:scale-105"
            >
              <Phone className="w-4 h-4 text-sky-400" />
              <span>Call: {companyConfig.phone.display}</span>
            </a>

            <a
              href={companyConfig.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-lg shadow-emerald-950/40 transition-all hover:scale-105"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Instant WhatsApp BOQ</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links Columns */}
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Col 1: Brand & Contact Info */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center font-black text-slate-950 text-xl tracking-tighter shadow-md">
              MA
            </div>
            <div>
              <div className="font-extrabold text-lg text-white">MA Enterprises</div>
              <p className="text-xs text-sky-400 font-medium">
                Futuristic 3D Platform • Delhi NCR
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Delivering high-precision building construction, luxury interior transformations, architectural tiling, and certified MEP solutions across Noida, Greater Noida, Ghaziabad, and Delhi.
          </p>

          <div className="space-y-2 pt-2 text-xs">
            <div className="flex items-start gap-2 text-slate-300">
              <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <span>{companyConfig.address.headquarters}</span>
            </div>

            <div className="flex items-center gap-2 text-slate-300">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Direct Calling: {companyConfig.phone.display}</span>
            </div>

            <div className="flex items-center gap-2 text-slate-300">
              <Clock className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{companyConfig.hours.operating}</span>
            </div>

            <div className="flex items-center gap-2 text-amber-400 font-semibold pt-1">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{companyConfig.hours.emergencyHelpline}</span>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-blue-950/30 border border-blue-900/40 text-[11px] text-slate-400 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>Service Boundary Notice:</strong> We operate strictly and exclusively across Delhi NCR (Noida, Greater Noida, Ghaziabad, Delhi). Services are strictly restricted to confirmed Delhi NCR territories.
            </span>
          </div>
        </div>

        {/* Col 2: Services 1-8 */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2">
            Building & Finishes
          </h3>
          <ul className="space-y-1.5 text-xs">
            {servicesData.slice(0, 8).map((svc) => (
              <li key={svc.id}>
                <Link
                  href={`/services/${svc.slug}`}
                  className="text-slate-400 hover:text-sky-400 transition-colors flex items-center gap-1.5"
                >
                  <span className="w-1 h-1 rounded-full bg-sky-500/60"></span>
                  <span>{svc.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Services 9-15 */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2">
            Engineering & MEP
          </h3>
          <ul className="space-y-1.5 text-xs">
            {servicesData.slice(8, 15).map((svc) => (
              <li key={svc.id}>
                <Link
                  href={`/services/${svc.slug}`}
                  className="text-slate-400 hover:text-sky-400 transition-colors flex items-center gap-1.5"
                >
                  <span className="w-1 h-1 rounded-full bg-emerald-500/60"></span>
                  <span>{svc.title}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/services/plumbing-services"
                className="text-sky-400 font-medium hover:text-sky-300 transition-colors flex items-center gap-1.5 pt-1"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>16 Plumbing Rate Cards</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: NCR Location Hubs */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2">
            Delhi NCR Hubs
          </h3>
          <ul className="space-y-2 text-xs">
            {locationsData.map((loc) => (
              <li key={loc.slug}>
                <Link
                  href={`/locations/${loc.slug}`}
                  className="block p-2 rounded-lg bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800/80 transition-colors"
                >
                  <div className="font-semibold text-white">{loc.city}</div>
                  <div className="text-[10px] text-slate-400 line-clamp-1">
                    {loc.featuredAreas[0]}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Preserved Plumbing Sub-services Bar */}
      <div className="border-t border-slate-800/80 py-6 px-4 bg-[#020914]">
        <div className="max-w-7xl mx-auto">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            Preserved Master Plumbing Services Directory (Exact Live Rates):
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-slate-400">
            {plumbingServicesData.map((p) => (
              <Link
                key={p.id}
                href="/services/plumbing-services"
                className="hover:text-sky-400 transition-colors"
              >
                {p.title} <span className="text-sky-500/80">({p.pricing.starting})</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Disclaimer */}
      <div className="border-t border-slate-800/60 py-5 px-4 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div>
            <p className="font-bold text-slate-300">
              © 2026 MA Enterprises. All rights reserved.
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Begampur, Greater Noida • Noida • Ghaziabad • Delhi NCR. Unverified service rates subject to site inspection &amp; BOQ.
            </p>
          </div>

          <div className="flex items-center gap-3 text-[11px] text-slate-400 flex-wrap justify-center sm:justify-end">
            <Link href="/about" className="hover:text-white">About</Link>
            <span>•</span>
            <Link href="/gallery" className="hover:text-white">Gallery</Link>
            <span>•</span>
            <Link href="/contact" className="hover:text-white">Contact</Link>
            <span>•</span>
            <Link href="/services/plumbing-services" className="hover:text-white">Plumbing Directory</Link>
            <span>•</span>
            <Link href="/locations/noida" className="hover:text-white">Noida</Link>
            <span>•</span>
            <Link href="/locations/greater-noida" className="hover:text-white">Greater Noida</Link>
            <span>•</span>
            <Link href="/locations/ghaziabad" className="hover:text-white">Ghaziabad</Link>
            <span>•</span>
            <Link href="/locations/delhi" className="hover:text-white">Delhi</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
