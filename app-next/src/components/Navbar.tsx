'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { companyConfig } from '../data/companyConfig';
import { locationsData } from '../data/locationsData';
import BrandLogo from './BrandLogo';
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  ChevronDown,
  Wrench,
  Zap,
  MapPin,
  Clock,
  ShieldCheck,
  FileText,
  Award
} from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locationsDropdownOpen, setLocationsDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0B1F5C]/95 backdrop-blur-md border-b border-blue-900/60 text-white shadow-xl">
      {/* Top Notification & Service Area Banner */}
      <div className="bg-[#07153D] text-xs py-1.5 px-4 border-b border-blue-900/40">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-slate-300">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-amber-400 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Emergency Visits Available (Paid Service)</span>
            </span>
            <span className="hidden sm:inline-block text-slate-600">|</span>
            <span className="hidden sm:flex items-center gap-1 text-slate-300">
              <Clock className="w-3 h-3 text-sky-400" />
              <span>{companyConfig.hours.operating}</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline-flex items-center gap-1 text-sky-300">
              <MapPin className="w-3 h-3 text-sky-400" />
              <span>Serving Noida, Gr. Noida, Ghaziabad (Masuri) &amp; Delhi NCR</span>
            </span>
            <span className="hidden md:inline-block text-slate-600">|</span>
            <a
              href="https://wa.me/918800984286"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <MessageCircle className="w-3 h-3" />
              <span>WhatsApp Us: 8800984286</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="max-w-7xl mx-auto px-4 py-2 sm:py-2.5 flex items-center justify-between gap-4">
        {/* Brand Logo - Custom Designed Vector Brandmark */}
        <Link href="/" className="flex items-center group shrink-0 py-0.5" aria-label="M A ENTERPRISES Home">
          <div className="relative h-11 sm:h-12 md:h-13 lg:h-14 xl:h-15 w-auto flex items-center group-hover:scale-[1.02] transition-transform duration-300">
            <BrandLogo className="h-10 sm:h-11 md:h-12 lg:h-13 xl:h-14 w-auto" />
          </div>
        </Link>

        {/* Desktop Menu Links */}
        <div className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-xs xl:text-sm font-semibold">
          <Link
            href="/"
            className="text-slate-200 hover:text-white transition-colors"
          >
            Home
          </Link>

          <Link
            href="/plumbing"
            className="flex items-center gap-1.5 text-slate-200 hover:text-[#1E9BF0] transition-colors"
          >
            <Wrench className="w-4 h-4 text-sky-400" />
            <span>Plumbing (48 Items)</span>
          </Link>

          <Link
            href="/electrical"
            className="flex items-center gap-1.5 text-slate-200 hover:text-amber-400 transition-colors"
          >
            <Zap className="w-4 h-4 text-amber-400" />
            <span>Electrical (29 Items)</span>
          </Link>

          <Link
            href="/#contractor-showcase"
            className="flex items-center gap-1.5 text-slate-200 hover:text-amber-400 transition-colors"
          >
            <Award className="w-4 h-4 text-amber-400" />
            <span>Contractor Rates</span>
          </Link>

          <Link
            href="/#rate-card"
            className="flex items-center gap-1.5 text-slate-200 hover:text-sky-300 transition-colors"
          >
            <FileText className="w-4 h-4 text-sky-400" />
            <span>2026 Price List</span>
          </Link>

          <Link
            href="/#visit-charges"
            className="text-slate-200 hover:text-white transition-colors"
          >
            Visit Charges
          </Link>

          {/* Locations Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLocationsDropdownOpen(!locationsDropdownOpen)}
              onMouseEnter={() => setLocationsDropdownOpen(true)}
              className="flex items-center gap-1 text-slate-200 hover:text-white transition-colors py-1 cursor-pointer"
            >
              <span>Areas</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {locationsDropdownOpen && (
              <div
                onMouseLeave={() => setLocationsDropdownOpen(false)}
                className="absolute top-full left-0 mt-2 w-56 rounded-xl bg-[#07153D] border border-blue-900/60 p-2 shadow-2xl z-50"
              >
                {locationsData.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/locations/${loc.slug}`}
                    onClick={() => setLocationsDropdownOpen(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-lg text-xs text-slate-300 hover:bg-[#0B1F5C] hover:text-white transition-colors"
                  >
                    <span>{loc.city}</span>
                    <span className="text-[10px] text-sky-400">
                      {loc.region}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/gallery"
            className="text-slate-200 hover:text-white transition-colors"
          >
            Showcase
          </Link>

          <Link
            href="/about"
            className="text-slate-200 hover:text-white transition-colors"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="text-slate-200 hover:text-white transition-colors"
          >
            Contact
          </Link>
        </div>

        {/* Call & WhatsApp Action Buttons */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <a
            href="tel:8800984286"
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition-all hover:scale-105"
          >
            <Phone className="w-3.5 h-3.5 text-sky-400" />
            <span>8800984286</span>
          </a>

          <a
            href="https://wa.me/918800984286"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1E9BF0] hover:bg-[#1880c7] text-white font-bold text-xs shadow-md shadow-sky-500/20 transition-all hover:scale-105"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg bg-blue-900/50 text-slate-200 hover:text-white focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#07153D] border-b border-blue-900/80 px-4 py-6 space-y-4">
          <div className="space-y-1">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-[#0B1F5C] hover:text-white"
            >
              Home
            </Link>

            <Link
              href="/plumbing"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-sky-300 hover:bg-[#0B1F5C]"
            >
              <Wrench className="w-4 h-4 text-sky-400" />
              <span>Plumbing Services (48 Items)</span>
            </Link>

            <Link
              href="/electrical"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-amber-300 hover:bg-[#0B1F5C]"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Electrical Services (29 Items)</span>
            </Link>

            <Link
              href="/#contractor-showcase"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-amber-300 hover:bg-[#0B1F5C]"
            >
              <Award className="w-4 h-4 text-amber-400" />
              <span>Civil &amp; Contractor Rates</span>
            </Link>

            <Link
              href="/#rate-card"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-[#0B1F5C]"
            >
              <FileText className="w-4 h-4 text-sky-400" />
              <span>2026 Customer Price List</span>
            </Link>

            <Link
              href="/#visit-charges"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-[#0B1F5C]"
            >
              Visit &amp; Inspection Charges (8 Types)
            </Link>

            <Link
              href="/gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-[#0B1F5C]"
            >
              Work Showcase &amp; Standards
            </Link>

            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-[#0B1F5C]"
            >
              About Us
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-[#0B1F5C]"
            >
              Contact
            </Link>
          </div>

          <div className="pt-4 border-t border-blue-900/60 flex flex-col gap-2.5">
            <a
              href="tel:8800984286"
              className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white/10 text-white font-bold text-sm"
            >
              <Phone className="w-4 h-4 text-sky-400" />
              <span>Call: 8800984286</span>
            </a>

            <a
              href="https://wa.me/918800984286"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#1E9BF0] text-white font-bold text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp: 8800984286</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
