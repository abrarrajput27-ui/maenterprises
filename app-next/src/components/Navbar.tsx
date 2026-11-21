'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { companyConfig } from '../data/companyConfig';
import { servicesData } from '../data/servicesData';
import { locationsData } from '../data/locationsData';
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  ChevronDown,
  ShieldAlert,
  Building,
  Layers,
  MapPin,
  Clock
} from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [locationsDropdownOpen, setLocationsDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#071c36]/95 backdrop-blur-md border-b border-slate-800 text-white shadow-xl">
      {/* Top Emergency & Info Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-[#0a2540] to-blue-950 text-xs py-1.5 px-4 border-b border-blue-900/40">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-slate-300">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-amber-400 font-semibold">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>24/7 Emergency MEP Helpline</span>
            </span>
            <span className="hidden sm:inline-block text-slate-500">|</span>
            <span className="hidden sm:flex items-center gap-1 text-slate-300">
              <Clock className="w-3 h-3 text-slate-400" />
              <span>Mon–Sun: 8:00 AM – 8:00 PM</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline-flex items-center gap-1 text-sky-400">
              <MapPin className="w-3 h-3" />
              <span>Noida • Greater Noida • Ghaziabad • Delhi</span>
            </span>
            <a
              href={companyConfig.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[11px] font-semibold hover:bg-emerald-500/30 transition-colors"
            >
              <MessageCircle className="w-3 h-3" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Brand Logo & Wordmark */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center font-black text-slate-950 text-xl tracking-tighter shadow-lg shadow-sky-500/20 group-hover:scale-105 transition-transform">
            MA
          </div>
          <div>
            <div className="font-extrabold text-lg tracking-tight text-white flex items-center gap-1.5">
              <span>MA Enterprises</span>
              <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.2 rounded bg-sky-500/20 text-sky-400 border border-sky-500/30">
                3D Platform
              </span>
            </div>
            <p className="text-[11px] text-slate-400 -mt-0.5">
              Construction • Renovation • MEP Solutions
            </p>
          </div>
        </Link>

        {/* Desktop Menu Links */}
        <div className="hidden lg:flex items-center gap-5 text-sm font-medium">
          <Link
            href="/"
            className="text-slate-300 hover:text-white transition-colors"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="text-slate-300 hover:text-white transition-colors"
          >
            About
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesDropdownOpen(true)}
            onMouseLeave={() => setServicesDropdownOpen(false)}
          >
            <button
              onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
              className="flex items-center gap-1 text-slate-300 hover:text-white transition-colors py-2"
              aria-expanded={servicesDropdownOpen}
            >
              <Building className="w-4 h-4 text-sky-400" />
              <span>Services (15)</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 transition-transform duration-200" />
            </button>

            {servicesDropdownOpen && (
              <div className="absolute top-full left-0 w-80 bg-[#071c36] border border-slate-700/80 rounded-xl shadow-2xl p-3 grid grid-cols-1 gap-1 z-50">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 py-1 border-b border-slate-800 mb-1 flex items-center justify-between">
                  <span>Approved Verticals</span>
                  <span className="text-sky-400">15 Categories</span>
                </div>
                <div className="max-h-[380px] overflow-y-auto pr-1 space-y-1">
                  {servicesData.map((svc) => (
                    <Link
                      key={svc.id}
                      href={`/services/${svc.slug}`}
                      onClick={() => setServicesDropdownOpen(false)}
                      className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-sky-500/10 transition-colors"
                    >
                      <span className="truncate">{svc.title}</span>
                      <span className="text-[10px] text-slate-400 shrink-0 ml-2">
                        {svc.id === 'plumbing' ? '16 Sub-rates' : 'BOQ'}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Delhi NCR Locations Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setLocationsDropdownOpen(true)}
            onMouseLeave={() => setLocationsDropdownOpen(false)}
          >
            <button
              onClick={() => setLocationsDropdownOpen(!locationsDropdownOpen)}
              className="flex items-center gap-1 text-slate-300 hover:text-white transition-colors py-2"
              aria-expanded={locationsDropdownOpen}
            >
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>NCR Locations</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {locationsDropdownOpen && (
              <div className="absolute top-full left-0 w-64 bg-[#071c36] border border-slate-700/80 rounded-xl shadow-2xl p-2.5 space-y-1 z-50">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 py-1 border-b border-slate-800 mb-1">
                  Delhi NCR Service Hubs
                </div>
                {locationsData.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/locations/${loc.slug}`}
                    onClick={() => setLocationsDropdownOpen(false)}
                    className="flex items-center justify-between px-2.5 py-2 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-emerald-500/10 transition-colors"
                  >
                    <span className="font-medium">{loc.city}</span>
                    <span className="text-[10px] text-slate-400">{loc.region}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/gallery"
            className="text-slate-300 hover:text-white transition-colors"
          >
            Gallery
          </Link>

          <Link
            href="/services/plumbing-services"
            className="flex items-center gap-1 text-sky-400 hover:text-sky-300 transition-colors"
          >
            <Layers className="w-4 h-4" />
            <span>16 Plumbing Rates</span>
          </Link>

          <Link
            href="/contact"
            className="text-slate-300 hover:text-white transition-colors"
          >
            Contact
          </Link>
        </div>

        {/* Right CTA Group */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={companyConfig.phone.callingUri}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-200 text-xs font-semibold hover:bg-slate-800 hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-sky-400" />
            <span>{companyConfig.phone.display}</span>
          </a>

          <a
            href={companyConfig.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-bold hover:from-emerald-500 hover:to-teal-500 shadow-md shadow-emerald-900/30 transition-all hover:scale-[1.02]"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Get 3D Quotation</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg bg-slate-800/80 text-slate-300 hover:text-white focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#071c36] border-b border-slate-800 px-4 pt-3 pb-6 space-y-4 max-h-[85vh] overflow-y-auto">
          <div className="space-y-2">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-slate-800"
            >
              Home
            </Link>

            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-slate-800"
            >
              About Company
            </Link>

            <Link
              href="/gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-slate-800"
            >
              Architectural Gallery
            </Link>

            <Link
              href="/services/plumbing-services"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-sky-400 hover:bg-slate-800"
            >
              16 Master Plumbing Rates
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-slate-800"
            >
              Contact &amp; Book Survey
            </Link>

            <div className="pt-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-sky-400 px-3 pb-1">
                All 15 Service Verticals
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                {servicesData.map((svc) => (
                  <Link
                    key={svc.id}
                    href={`/services/${svc.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:bg-slate-800 hover:text-white"
                  >
                    {svc.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 px-3 pb-1">
                Delhi NCR Service Hubs
              </p>
              <div className="grid grid-cols-2 gap-1">
                {locationsData.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/locations/${loc.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-1.5 rounded-lg text-xs text-slate-300 hover:bg-slate-800 hover:text-white"
                  >
                    {loc.city}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex flex-col gap-2.5">
            <a
              href={companyConfig.phone.callingUri}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-slate-800 text-slate-200 text-sm font-semibold"
            >
              <Phone className="w-4 h-4 text-sky-400" />
              <span>Call: {companyConfig.phone.display}</span>
            </a>

            <a
              href={companyConfig.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-sm font-bold shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Direct WhatsApp Consultation</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
