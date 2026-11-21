'use client';

import React, { useState } from 'react';
import { companyConfig } from '../../data/companyConfig';
import { servicesData } from '../../data/servicesData';
import {
  Send,
  MessageCircle,
  Phone,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles
} from 'lucide-react';

interface EnquiryFormProps {
  defaultService?: string;
  defaultLocation?: string;
  compact?: boolean;
}

export default function EnquiryForm({
  defaultService = '',
  defaultLocation = '',
  compact = false
}: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(defaultService || '');
  const [location, setLocation] = useState(defaultLocation || 'Noida');
  const [customSector, setCustomSector] = useState('');
  const [scopeDetails, setScopeDetails] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = 'Please enter your full name.';
    }

    const cleanPhone = phone.replace(/[^0-9]/g, '');
    if (!cleanPhone) {
      newErrors.phone = 'Please enter your 10-digit mobile number.';
    } else if (cleanPhone.length < 10) {
      newErrors.phone = 'Mobile number must be at least 10 digits.';
    }

    if (!service) {
      newErrors.service = 'Please select the required service vertical.';
    }

    if (!location) {
      newErrors.location = 'Please select your Delhi NCR location.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const fullLocation = customSector.trim()
      ? `${location} (${customSector.trim()})`
      : location;

    const messageText = `Namaste MA Enterprises,

*New Project / Site Inspection Inquiry:*
• *Client Name:* ${name.trim()}
• *Contact Phone:* +91 ${cleanPhone}
• *Service Category:* ${service}
• *Site Location:* ${fullLocation}
• *Scope / Requirements:* ${scopeDetails.trim() || 'Requesting on-site measurement & transparent BOQ quotation.'}

Please confirm site engineer availability for an on-site survey.`;

    const encodedMessage = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/${companyConfig.whatsapp.number}?text=${encodedMessage}`;

    // Safely store lead in browser localStorage as a non-volatile fallback
    try {
      if (typeof window !== 'undefined') {
        const leadRecord = {
          name: name.trim(),
          phone: cleanPhone,
          service,
          location: fullLocation,
          scope: scopeDetails.trim(),
          timestamp: new Date().toISOString()
        };
        const existingLeads = JSON.parse(localStorage.getItem('ma_leads') || '[]');
        existingLeads.unshift(leadRecord);
        localStorage.setItem('ma_leads', JSON.stringify(existingLeads.slice(0, 20)));
      }
    } catch {
      // LocalStorage access silent fallback
    }

    // Direct handoff to official WhatsApp
    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  return (
    <div className={`bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden ${compact ? 'p-6' : 'p-6 sm:p-8'}`}>
      <div className="space-y-2 border-b border-slate-100 pb-5 mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          <span>Direct Engineering Desk</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          Book On-Site Inspection &amp; BOQ
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed">
          Certified site engineer visit across Noida, Greater Noida, Ghaziabad, and Delhi. Accurate measurements, specified brand materials, and itemized transparent BOQ.
        </p>
      </div>

      {isSubmitted ? (
        <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-base text-slate-900">Inquiry Dispatched via WhatsApp</h4>
            <p className="text-xs text-slate-600 max-w-sm mx-auto">
              Your inquiry has been generated and handed to our WhatsApp engineering desk. If WhatsApp did not open automatically, click below:
            </p>
          </div>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={companyConfig.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Open WhatsApp Chat</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setIsSubmitted(false);
                setName('');
                setPhone('');
                setScopeDetails('');
              }}
              className="text-xs text-slate-600 hover:text-slate-900 underline font-semibold"
            >
              Submit Another Inquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* 1. Name and Phone Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="clientName" className="block text-xs font-bold text-slate-700 mb-1">
                Your Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                id="clientName"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rajesh Kumar"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                  errors.name
                    ? 'border-rose-400 bg-rose-50/30 focus:ring-rose-400'
                    : 'border-slate-300 focus:border-amber-500 focus:ring-amber-400/20'
                }`}
                aria-required="true"
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && (
                <p className="text-[11px] text-rose-600 font-semibold mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="clientPhone" className="block text-xs font-bold text-slate-700 mb-1">
                Mobile Number (10 Digits) <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-xs font-bold text-slate-400">
                  +91
                </span>
                <input
                  id="clientPhone"
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
                  placeholder="98765 43210"
                  className={`w-full pl-11 pr-3.5 py-2.5 rounded-xl border text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                    errors.phone
                      ? 'border-rose-400 bg-rose-50/30 focus:ring-rose-400'
                      : 'border-slate-300 focus:border-amber-500 focus:ring-amber-400/20'
                  }`}
                  aria-required="true"
                  aria-invalid={Boolean(errors.phone)}
                />
              </div>
              {errors.phone && (
                <p className="text-[11px] text-rose-600 font-semibold mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>
          </div>

          {/* 2. Service and Location Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="clientService" className="block text-xs font-bold text-slate-700 mb-1">
                Service Category <span className="text-rose-500">*</span>
              </label>
              <select
                id="clientService"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-slate-900 bg-white focus:outline-none focus:ring-2 transition-all ${
                  errors.service
                    ? 'border-rose-400 bg-rose-50/30 focus:ring-rose-400'
                    : 'border-slate-300 focus:border-amber-500 focus:ring-amber-400/20'
                }`}
                aria-required="true"
                aria-invalid={Boolean(errors.service)}
              >
                <option value="" disabled>
                  Select Required Service
                </option>
                {servicesData.map((svc) => (
                  <option key={svc.id} value={svc.title}>
                    {svc.title} {svc.id === 'plumbing' ? '(16 Sub-services)' : ''}
                  </option>
                ))}
                <option value="General Turnkey Consultation">
                  Multiple Services / General Turnkey Consultation
                </option>
              </select>
              {errors.service && (
                <p className="text-[11px] text-rose-600 font-semibold mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.service}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="clientLocation" className="block text-xs font-bold text-slate-700 mb-1">
                NCR City Corridor <span className="text-rose-500">*</span>
              </label>
              <select
                id="clientLocation"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-slate-900 bg-white focus:outline-none focus:ring-2 transition-all ${
                  errors.location
                    ? 'border-rose-400 bg-rose-50/30 focus:ring-rose-400'
                    : 'border-slate-300 focus:border-amber-500 focus:ring-amber-400/20'
                }`}
                aria-required="true"
                aria-invalid={Boolean(errors.location)}
              >
                <option value="Noida">Noida (All Sectors &amp; Expressway)</option>
                <option value="Greater Noida">Greater Noida (West, Pari Chowk, Zeta)</option>
                <option value="Ghaziabad">Ghaziabad (Indirapuram, Vaishali, Raj Nagar)</option>
                <option value="Delhi">Delhi (East, South, Central NCR Corridors)</option>
              </select>
              {errors.location && (
                <p className="text-[11px] text-rose-600 font-semibold mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.location}</span>
                </p>
              )}
            </div>
          </div>

          {/* 3. Specific Sector / Society (Optional) */}
          <div>
            <label htmlFor="clientSector" className="block text-xs font-bold text-slate-700 mb-1">
              Sector / Society / Landmark <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <input
              id="clientSector"
              type="text"
              value={customSector}
              onChange={(e) => setCustomSector(e.target.value)}
              placeholder="e.g. Sector 137, Gaur City 2, or Indirapuram"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20 transition-all"
            />
          </div>

          {/* 4. Project Details / Scope (Optional) */}
          <div>
            <label htmlFor="clientScope" className="block text-xs font-bold text-slate-700 mb-1">
              Project Description / BOQ Requirements <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <textarea
              id="clientScope"
              rows={3}
              value={scopeDetails}
              onChange={(e) => setScopeDetails(e.target.value)}
              placeholder="e.g. 3BHK flat interior woodwork, tile laying in 2 bathrooms, or terrace waterproofing..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20 transition-all resize-y"
            ></textarea>
          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500 pt-1">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Zero-Spam Privacy Pledge</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span>Inspection Fee Adjusted in BOQ</span>
            </div>
          </div>

          {/* Submit Actions */}
          <div className="pt-2 space-y-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-xl shadow-emerald-950/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Generating Inquiry...</span>
              ) : (
                <>
                  <MessageCircle className="w-4 h-4" />
                  <span>Send WhatsApp Inquiry to Site Engineer</span>
                  <Send className="w-3.5 h-3.5 ml-1" />
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 text-center">
              <span>Or speak with an engineer immediately:</span>
              <a
                href={companyConfig.phone.callingUri}
                className="text-slate-900 font-bold hover:text-amber-600 flex items-center gap-1"
              >
                <Phone className="w-3 h-3 text-amber-600" />
                <span>{companyConfig.phone.display}</span>
              </a>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
