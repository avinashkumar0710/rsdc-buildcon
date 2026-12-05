"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { useQuoteModal, QuotePrefill } from "./QuoteModalContext";
import { getWhatsAppUrl } from "@/data/siteConfig";

export function QuoteTriggerButton({
  children,
  prefill,
  className = "",
  id,
}: {
  children: React.ReactNode;
  prefill?: QuotePrefill;
  className?: string;
  id?: string;
}) {
  const { openQuoteModal } = useQuoteModal();
  return (
    <button
      id={id}
      type="button"
      onClick={() => openQuoteModal(prefill)}
      className={className}
    >
      {children}
    </button>
  );
}

export function InlineQuoteForm({ defaultCity = "Bhilai" }: { defaultCity?: string }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Turnkey Construction");
  const [city, setCity] = useState(defaultCity);
  const [plotSize, setPlotSize] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, "").length < 10) return;
    setSubmitted(true);
  };

  if (submitted) {
    const waText = [
      `Hi RSDC Buildcon, I submitted a consultation request on the website:`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      `City: ${city}`,
      plotSize ? `Plot Size: ${plotSize}` : "",
      message ? `Notes: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return (
      <div className="rounded-2xl border border-forest/30 bg-forest-soft/50 p-6 sm:p-8 text-center space-y-4">
        <CheckCircle2 className="h-10 w-10 text-forest mx-auto" />
        <h3 className="text-xl font-bold text-ink">Consultation Request Logged</h3>
        <p className="text-sm text-ink-secondary max-w-md mx-auto">
          Thank you, <strong>{name}</strong>. Our architect team will contact you at <strong>{phone}</strong> shortly. For an immediate response, continue directly on WhatsApp:
        </p>
        <div className="flex justify-center gap-3 pt-1">
          <a
            href={getWhatsAppUrl(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95"
          >
            <MessageCircle className="h-4 w-4" />
            Continue on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="rounded-xl border border-line-strong bg-surface px-4 py-2.5 text-sm font-semibold text-ink"
          >
            Send Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-line bg-surface p-6 sm:p-8 shadow-sm space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="inline-name" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
            Full Name *
          </label>
          <input
            id="inline-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-line-strong bg-canvas px-4 py-2.5 text-sm text-ink focus:border-brass focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="inline-phone" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
            Phone / WhatsApp *
          </label>
          <input
            id="inline-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full rounded-xl border border-line-strong bg-canvas px-4 py-2.5 text-sm text-ink focus:border-brass focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="inline-service" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
            Service Required
          </label>
          <select
            id="inline-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-xl border border-line-strong bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brass focus:outline-none"
          >
            <option>Turnkey Construction</option>
            <option>Civil Work (₹900/sqft)</option>
            <option>2D Vastu & 3D Design</option>
            <option>Turnkey Interiors</option>
            <option>Project Management (PMC)</option>
          </select>
        </div>
        <div>
          <label htmlFor="inline-city" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
            City
          </label>
          <select
            id="inline-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-xl border border-line-strong bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brass focus:outline-none"
          >
            <option>Bhilai</option>
            <option>Durg</option>
            <option>Raipur</option>
            <option>Jamshedpur</option>
            <option>Jamalpur</option>
            <option>Other City (Online Design)</option>
          </select>
        </div>
        <div>
          <label htmlFor="inline-plot" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
            Plot Size (Optional)
          </label>
          <input
            id="inline-plot"
            type="text"
            value={plotSize}
            onChange={(e) => setPlotSize(e.target.value)}
            placeholder="e.g. 30 × 40 ft"
            className="w-full rounded-xl border border-line-strong bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brass focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="inline-msg" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
          Brief Project Requirements (Optional)
        </label>
        <textarea
          id="inline-msg"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about floors needed, facing direction, or preferred package..."
          className="w-full rounded-xl border border-line-strong bg-canvas px-4 py-2.5 text-sm text-ink focus:border-brass focus:outline-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <p className="text-xs text-ink-muted">
          No spam. Direct architectural consultation with Rohit Singh&apos;s studio.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brass px-6 py-3 text-sm font-semibold text-white hover:bg-brass-dark transition-colors shrink-0"
        >
          Book Free Consultation
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
