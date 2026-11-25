'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { electricalServicesList, visitAndInspectionCharges } from '../../data/rateCard2026';
import { companyConfig } from '../../data/companyConfig';
import { getWhatsAppEnquiryUrl } from '../../lib/whatsapp';
import Breadcrumbs from '../../components/Breadcrumbs';
import {
  Zap,
  Search,
  CheckCircle2,
  Phone,
  MessageCircle,
  ShieldCheck,
  AlertCircle,
  Cpu,
  Layers,
  ArrowRight
} from 'lucide-react';

export default function ElectricalPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Point & Appliance Installation',
    'Modular Switches & Distribution Board',
    'Lighting & Special Installation',
    'Wiring & Electrical Services'
  ];

  const filteredServices = electricalServicesList.filter((svc) => {
    const matchesSearch = svc.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || svc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-[#FAF9F6] text-slate-900 min-h-screen">
      {/* Hero Header */}
      <section className="bg-gradient-to-br from-[#0B1F5C] via-[#0D2469] to-[#07153D] text-white py-16 px-4 border-b border-blue-900/60">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[
              { name: 'Electrical Services', url: '/electrical' }
            ]}
          />

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-bold tracking-wide">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>OFFICIAL 2026 RATE LIST — 29 CERTIFIED ELECTRICAL SERVICES</span>
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                Premium Electrical Contracting & Wiring
              </h1>

              <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
                Certified electricians and load-tested electrical execution in Noida, Greater Noida, Ghaziabad, and Delhi NCR. From modular switch fitting to complete flat rewiring.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={companyConfig.phone.callingUri}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-[#0B1F5C] font-bold text-sm shadow-lg hover:bg-slate-100 transition-all hover:scale-105"
                >
                  <Phone className="w-4 h-4 text-sky-600" />
                  <span>Call: {companyConfig.phone.display}</span>
                </a>

                <a
                  href={getWhatsAppEnquiryUrl({
                    department: 'Electrical',
                    serviceName: 'Electrical Consultation & Inspection',
                    price: '₹1,500'
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1E9BF0] hover:bg-[#1880c7] text-white font-bold text-sm shadow-lg shadow-sky-500/30 transition-all hover:scale-105"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Book Electrician via WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Quick Summary Card */}
            <div className="lg:col-span-4 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 text-white space-y-3">
              <h3 className="font-bold text-base text-amber-300 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                <span>Safety & Standards</span>
              </h3>
              <ul className="text-xs space-y-2 text-slate-200">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Electrical Site Inspection: <strong>₹1,500</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>IS 732 compliant load balancing & safety earthing</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Complete flat wiring via scope quotation</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Service Areas: Noida, Gr. Noida, Ghaziabad, Delhi</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 py-12 space-y-12">
        {/* Search & Filter Toolbar */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search electrical services (e.g., AC point, MCB, fan, chandelier)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E9BF0]"
              />
            </div>

            <div className="text-xs text-slate-500 font-medium">
              Showing <span className="font-bold text-slate-900">{filteredServices.length}</span> of 29 electrical items
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0B1F5C] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((svc) => (
            <div
              key={svc.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 hover:border-amber-400/60 hover:shadow-md transition-all flex flex-col justify-between group"
            >
              {svc.image && (
                <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={svc.image}
                    alt={svc.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-sm text-amber-800 shadow-sm border border-white/20">
                      {svc.category}
                    </span>
                  </div>
                </div>
              )}

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  {!svc.image && (
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-100">
                        {svc.category}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">{svc.unit}</span>
                    </div>
                  )}

                  <h3 className="font-bold text-base text-slate-900 group-hover:text-amber-600 transition-colors leading-snug">
                    {svc.name}
                  </h3>
                  {svc.description && (
                    <p className="text-xs text-slate-600 leading-relaxed mt-2 line-clamp-2">
                      {svc.description}
                    </p>
                  )}
                  <span className="text-[11px] text-slate-400 font-mono mt-2 block">{svc.unit}</span>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Starting Rate</span>
                    <span className="text-xl font-black text-[#0B1F5C] font-mono">{svc.priceFormatted}</span>
                  </div>

                  <a
                    href={getWhatsAppEnquiryUrl({
                      department: 'Electrical',
                      serviceName: svc.name,
                      price: svc.priceFormatted
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-[#0B1F5C] hover:bg-[#1E9BF0] text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Book</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Complete Flat Electrical Work Banner */}
        <section className="bg-gradient-to-r from-[#0B1F5C] via-[#102D82] to-[#0B1F5C] rounded-3xl p-8 sm:p-10 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-400/30">
              CUSTOM CONTRACTING
            </span>
            <h2 className="text-2xl sm:text-3xl font-black">Complete Flat Wiring & Electrical Package</h2>
            <p className="text-slate-200 text-sm leading-relaxed">
              Planning new construction or rewiring an entire apartment? We perform detailed site inspections, point counts, load calculations, and provide an itemized BOQ quotation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href={getWhatsAppEnquiryUrl({
                department: 'Electrical',
                serviceName: 'Complete Flat Wiring & Electrical Package'
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-[#1E9BF0] hover:bg-[#1880c7] text-white font-bold text-sm shadow-lg transition-transform hover:scale-105"
            >
              Request Site Inspection
            </a>

            <a
              href={companyConfig.phone.callingUri}
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition-all hover:scale-105"
            >
              Call: {companyConfig.phone.display}
            </a>
          </div>
        </section>

        {/* Visit & Inspection Charges Section */}
        <section id="visit-charges" className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
              TRANSPARENT INSPECTION CHARGES
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Visit & Inspection Rates
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm">
              Standardized inspection and survey fees across Delhi NCR.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {visitAndInspectionCharges.map((visit) => (
              <div
                key={visit.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-lg font-black text-[#0B1F5C] font-mono">{visit.price}</span>
                    {visit.badge && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-100 text-sky-800">
                        {visit.badge}
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 mb-1">{visit.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{visit.description}</p>
                </div>

                <div>
                  {visit.notes && (
                    <p className="text-[10px] text-amber-600 bg-amber-50 p-2 rounded-lg mt-3 border border-amber-100">
                      {visit.notes}
                    </p>
                  )}

                  <a
                    href={getWhatsAppEnquiryUrl({
                      department: visit.badge || 'Electrical',
                      serviceName: visit.title,
                      price: visit.price
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 w-full py-2 rounded-xl bg-slate-100 hover:bg-[#1E9BF0] hover:text-white text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Book Visit</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Important Terms from 2026 PDF */}
        <section className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-slate-800 space-y-3">
          <div className="flex items-center gap-2 font-bold text-amber-900 text-sm">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
            <span>Important Terms & Electrical Notes (2026 Price List)</span>
          </div>
          <ul className="text-xs space-y-1.5 text-slate-700 list-disc list-inside">
            <li>Prices are suggested premium customer-facing starting prices, not labour-only rates.</li>
            <li>Electrical wire, switches, modular plates, MCBs, DB, fixtures, and other materials are charged separately unless specifically included in the quotation.</li>
            <li>Final price depends on site inspection, point quantity, wiring length, and actual scope of work.</li>
            <li>Complete flat wiring packages require a site inspection and scope-based quotation.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
