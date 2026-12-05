"use client";

import React, { createContext, useContext, useState } from "react";
import { X, ArrowRight, ArrowLeft, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/data/siteConfig";

export interface QuotePrefill {
  service?: string;
  city?: string;
  plotSize?: string;
  contextNote?: string;
}

interface QuoteModalContextType {
  openQuoteModal: (prefill?: QuotePrefill) => void;
  closeQuoteModal: () => void;
}

const QuoteModalContext = createContext<QuoteModalContextType>({
  openQuoteModal: () => {},
  closeQuoteModal: () => {},
});

export function useQuoteModal() {
  return useContext(QuoteModalContext);
}

const SERVICE_OPTIONS = [
  { id: "Turnkey Construction", label: "Turnkey Home Construction", desc: "Civil (₹900), Standard (₹1,400) or Premium (₹1,700/sqft)" },
  { id: "Architectural Design", label: "House Plan & 3D Design", desc: "2D Vastu Plan (₹2/sqft), 3D Elevation & Working Drawings" },
  { id: "Interior Design", label: "Turnkey Interior Design", desc: "Modular kitchen, wardrobes, ceiling & complete home interiors" },
  { id: "Project Management (PMC)", label: "Project Management (PMC)", desc: "Approvals, material procurement & site supervision" },
];

const TIMELINE_OPTIONS = [
  "Immediately (Within 1 month)",
  "Within 2–3 months",
  "Planning for 3–6 months",
  "Just exploring budget",
];

export function QuoteModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);

  const [service, setService] = useState("Turnkey Construction");
  const [city, setCity] = useState("Bhilai");
  const [plotSize, setPlotSize] = useState("");
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [contextNote, setContextNote] = useState("");
  const [error, setError] = useState("");

  const openQuoteModal = (prefill?: QuotePrefill) => {
    setSubmitted(false);
    setError("");
    setService(prefill?.service || "Turnkey Construction");
    setCity(prefill?.city || "Bhilai");
    setPlotSize(prefill?.plotSize || "");
    setContextNote(prefill?.contextNote || "");
    setStep(prefill?.service ? 2 : 1);
    setIsOpen(true);
  };

  const closeQuoteModal = () => {
    setIsOpen(false);
  };

  const buildSummaryMessage = () => {
    const parts = [
      `Hello RSDC Buildcon, I would like a free consultation/quote.`,
      `Name: ${name || "Homeowner"}`,
      `Phone: ${phone || "Not shared"}`,
      `Service: ${service}`,
      `City: ${city}`,
      plotSize ? `Plot / Area: ${plotSize}` : "",
      `Timeline: ${timeline}`,
      contextNote ? `Reference: ${contextNote}` : "",
    ].filter(Boolean);
    return parts.join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, "").length < 10) {
      setError("Please enter your name and a valid 10-digit mobile/WhatsApp number.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <QuoteModalContext.Provider value={{ openQuoteModal, closeQuoteModal }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/70 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
        >
          <div className="relative w-full max-w-xl rounded-2xl bg-surface shadow-2xl border border-line overflow-hidden max-h-[92vh] overflow-y-auto">
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-line px-6 py-4 bg-canvas">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-brass">
                  Free Consultation & Quote
                </p>
                <h2 id="quote-modal-title" className="text-lg font-bold text-ink mt-0.5">
                  {submitted ? "Request Received" : `Step ${step} of 3 — Tell us about your project`}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeQuoteModal}
                aria-label="Close quote dialog"
                className="rounded-lg p-2 text-ink-muted hover:bg-subtle hover:text-ink transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Step Progress Bar */}
            {!submitted && (
              <div className="h-1 w-full bg-subtle">
                <div
                  className="h-full bg-brass transition-all duration-300"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            )}

            <div className="p-6">
              {contextNote && !submitted && (
                <div className="mb-4 rounded-lg bg-brass-soft border border-brass/25 px-3.5 py-2 text-xs text-ink">
                  <span className="font-semibold text-brass-dark">Selected reference:</span> {contextNote}
                </div>
              )}

              {submitted ? (
                <div className="text-center py-4 space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest-soft text-forest">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-ink">Thank you, {name}!</h3>
                  <p className="text-sm text-ink-secondary max-w-md mx-auto">
                    Your <strong>{service}</strong> inquiry for <strong>{city}</strong> has been logged. Architect Rohit Singh&apos;s team typically responds within 2 working hours.
                  </p>
                  <div className="rounded-xl bg-canvas border border-line p-4 text-left text-xs text-ink-secondary space-y-1">
                    <p><strong>Service:</strong> {service}</p>
                    <p><strong>City:</strong> {city}</p>
                    {plotSize && <p><strong>Plot / Area:</strong> {plotSize}</p>}
                    <p><strong>Timeline:</strong> {timeline}</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={getWhatsAppUrl(buildSummaryMessage())}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-white hover:opacity-95 transition-opacity"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send Directly on WhatsApp
                    </a>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-line-strong px-5 py-3 text-sm font-semibold text-ink hover:bg-subtle transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      Call Studio
                    </a>
                  </div>
                </div>
              ) : step === 1 ? (
                <div className="space-y-3">
                  <p className="text-sm font-medium text-ink-secondary mb-2">
                    What service are you looking for?
                  </p>
                  <div className="grid gap-2.5">
                    {SERVICE_OPTIONS.map((opt) => {
                      const active = service === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setService(opt.id);
                            setStep(2);
                          }}
                          className={`w-full text-left rounded-xl border p-4 transition-all ${
                            active
                              ? "border-brass bg-brass-soft/60"
                              : "border-line hover:border-brass/60 hover:bg-canvas"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-sm text-ink">{opt.label}</span>
                            <ArrowRight className="h-4 w-4 text-brass" />
                          </div>
                          <p className="text-xs text-ink-muted mt-1">{opt.desc}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : step === 2 ? (
                <div className="space-y-4">
                  <div>
                    <label htmlFor="quote-city" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                      Project City / Location
                    </label>
                    <select
                      id="quote-city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded-xl border border-line-strong bg-surface px-4 py-2.5 text-sm text-ink focus:border-brass focus:outline-none"
                    >
                      <option value="Bhilai">Bhilai (Chhattisgarh)</option>
                      <option value="Durg">Durg (Chhattisgarh)</option>
                      <option value="Raipur">Raipur / Naya Raipur (Chhattisgarh)</option>
                      <option value="Jamshedpur">Jamshedpur (Jharkhand)</option>
                      <option value="Jamalpur">Jamalpur (Bihar)</option>
                      <option value="Other City (Online Design)">Other City in India / NRI (Online Design)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="quote-plot" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                      Plot Dimensions or Built-up Area (Optional)
                    </label>
                    <input
                      id="quote-plot"
                      type="text"
                      value={plotSize}
                      onChange={(e) => setPlotSize(e.target.value)}
                      placeholder="e.g. 30 × 40 ft East-facing or 2,000 sq.ft."
                      className="w-full rounded-xl border border-line-strong bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-brass focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-timeline" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                      Expected Timeline
                    </label>
                    <select
                      id="quote-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full rounded-xl border border-line-strong bg-surface px-4 py-2.5 text-sm text-ink focus:border-brass focus:outline-none"
                    >
                      {TIMELINE_OPTIONS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center justify-between pt-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-2 rounded-xl bg-charcoal px-5 py-2.5 text-sm font-semibold text-white hover:bg-charcoal-light transition-colors"
                    >
                      Continue
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="quote-name" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-line-strong bg-surface px-4 py-2.5 text-sm text-ink focus:border-brass focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-phone" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-xl border border-line-strong bg-surface px-4 py-2.5 text-sm text-ink focus:border-brass focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-email" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                      Email Address (Optional — for PDF Brochure / Estimate)
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-line-strong bg-surface px-4 py-2.5 text-sm text-ink focus:border-brass focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                      {error}
                    </p>
                  )}

                  <div className="flex items-center justify-between pt-3">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-brass px-6 py-2.5 text-sm font-semibold text-white hover:bg-brass-dark transition-colors"
                    >
                      Get My Free Quote
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </QuoteModalContext.Provider>
  );
}
