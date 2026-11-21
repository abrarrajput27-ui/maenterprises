import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';
import EnquiryForm from '../../components/ui/EnquiryForm';
import { companyConfig } from '../../data/companyConfig';
import { locationsData } from '../../data/locationsData';
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ShieldCheck,
  HardHat,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us | Project Consultation & Site Survey',
  description:
    'Contact MA Enterprises for on-site inspection, itemized BOQ estimates, and turnkey construction consultation across Noida, Greater Noida, Ghaziabad, and Delhi.',
  alternates: {
    canonical: 'https://maenterprises.in/contact',
  },
  openGraph: {
    title: 'Contact MA Enterprises | Project Consultation & Site Survey',
    description:
      'Book a certified site inspection across Noida, Greater Noida, Ghaziabad, and Delhi NCR with MA Enterprises.',
    url: 'https://maenterprises.in/contact',
    siteName: 'MA Enterprises',
    images: [
      {
        url: '/assets/about-building-hd.jpg',
        width: 1200,
        height: 800,
        alt: 'Contact MA Enterprises Desk',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact MA Enterprises | Site Survey & BOQ',
    description:
      'Turnkey construction, renovation, and MEP engineering consultation across Delhi NCR.',
    images: ['/assets/about-building-hd.jpg'],
  },
};

export default function ContactPage() {
  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact MA Enterprises',
    url: 'https://maenterprises.in/contact',
    description:
      'Direct contact desk and site inspection booking for MA Enterprises across Delhi NCR.',
    mainEntity: {
      '@type': 'HomeAndConstructionBusiness',
      name: companyConfig.name,
      telephone: companyConfig.phone.primary,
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
    },
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />

      <Breadcrumbs
        items={[
          { name: 'Contact', url: '/contact' },
        ]}
      />

      {/* Header */}
      <section className="bg-gradient-to-b from-slate-950 via-[#07111e] to-slate-950 text-white py-14 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
            <HardHat className="w-3.5 h-3.5" />
            <span>Direct Engineering Consultation</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Connect With Our Site Engineers
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Need an on-site survey, laser measurements, or a transparent Bill of Quantities (BOQ)? Reach out directly or dispatch your requirement via our verified desk.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Direct Contact Details & Info */}
        <div className="lg:col-span-5 space-y-8">
          {/* Verified Phone & WhatsApp Box */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-black text-slate-900 border-b border-slate-100 pb-3">
              Direct Contact Channels
            </h2>

            <div className="space-y-4">
              <a
                href={companyConfig.phone.callingUri}
                className="flex items-start gap-4 p-4 rounded-2xl bg-[#FAF9F6] hover:bg-amber-50 border border-slate-200 hover:border-amber-400 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Direct Calling Helpline
                  </span>
                  <span className="text-base font-black text-slate-900 group-hover:text-amber-700">
                    {companyConfig.phone.display}
                  </span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Speak directly with a project coordinator
                  </span>
                </div>
              </a>

              <a
                href={companyConfig.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-4 rounded-2xl bg-[#FAF9F6] hover:bg-emerald-50 border border-slate-200 hover:border-emerald-400 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Instant WhatsApp BOQ Desk
                  </span>
                  <span className="text-base font-black text-slate-900 group-hover:text-emerald-700">
                    Chat on WhatsApp
                  </span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Send floor plans, photos, and project queries
                  </span>
                </div>
              </a>
            </div>

            {/* Operating Hours */}
            <div className="pt-2 border-t border-slate-100 space-y-3 text-xs">
              <div className="flex items-start gap-2.5 text-slate-700">
                <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong>Operating Hours:</strong> {companyConfig.hours.operating}
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-slate-700">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong>Emergency Response:</strong> {companyConfig.hours.emergencyHelpline}
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-slate-700">
                <MapPin className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <strong>Headquarters:</strong> {companyConfig.address.headquarters}
                </div>
              </div>
            </div>
          </div>

          {/* Regional Hubs Box */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span>Delhi NCR Regional Service Hubs</span>
            </h3>
            <p className="text-xs text-slate-600">
              We deploy certified site engineers and equipment across all major corridors:
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              {locationsData.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="p-3 rounded-xl bg-[#FAF9F6] hover:bg-emerald-50 border border-slate-200/80 text-xs font-bold text-slate-800 hover:text-emerald-700 transition-colors flex items-center justify-between"
                >
                  <span>{loc.city}</span>
                  <ArrowRight className="w-3 h-3 text-emerald-600" />
                </Link>
              ))}
            </div>
          </div>

          {/* Boundary Notice */}
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>
              <strong>Service Boundary Notice:</strong> We operate strictly and exclusively across Noida, Greater Noida, Ghaziabad, and Delhi. We do not service non-NCR regions.
            </span>
          </div>
        </div>

        {/* Right Column: Interactive Verified Enquiry Form */}
        <div className="lg:col-span-7">
          <EnquiryForm />
        </div>
      </div>
    </div>
  );
}
