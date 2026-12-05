import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ExternalLink, MessageCircle } from "lucide-react";
import { siteConfig, officeLocations, getWhatsAppUrl } from "@/data/siteConfig";
import { faqs } from "@/data/content";
import { InlineQuoteForm } from "@/components/QuoteHelpers";
import { FaqAccordion } from "@/components/PortfolioGallery";

export const metadata: Metadata = {
  title: "Contact RSDC Buildcon — Bhilai HQ, Raipur, Durg & Partner Offices",
  description:
    "Contact RSDC Buildcon in Supela, Bhilai (+91 90981 19556) or our partner desks in Raipur, Durg, Jamshedpur & Jamalpur for a free architectural or turnkey construction quote.",
  alternates: { canonical: "/contact" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.answer,
    },
  })),
};

export default function ContactPage() {
  return (
    <div className="bg-canvas pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Proper Single Top H1 */}
      <section className="bg-charcoal text-white py-14 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-brass">
            Get In Touch
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white">
            Contact RSDC Buildcon
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            Visit our headquarters in Supela, Bhilai, connect with a regional partner office, or share your plot details below for a free consultation.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left HQ Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-7 space-y-5">
              <div>
                <span className="rounded-md bg-brass-soft px-2.5 py-1 text-xs font-bold text-brass-dark">
                  Headquarters · Bhilai
                </span>
                <h2 className="text-xl font-bold text-ink mt-2.5">Principal Architecture Studio</h2>
              </div>

              <div className="space-y-3.5 text-sm text-ink-secondary">
                <p className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-brass shrink-0 mt-1" />
                  <span>{siteConfig.contact.hqAddress}</span>
                </p>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-center gap-3 font-semibold text-ink hover:text-brass-dark tabular-nums"
                >
                  <Phone className="h-4 w-4 text-brass shrink-0" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.contact.emailHref}
                  className="flex items-center gap-3 hover:text-ink"
                >
                  <Mail className="h-4 w-4 text-brass shrink-0" />
                  <span>{siteConfig.contact.email}</span>
                </a>
                <p className="flex items-center gap-3 text-xs text-ink-muted">
                  <Clock className="h-4 w-4 text-brass shrink-0" />
                  <span>{siteConfig.contact.hours}</span>
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <a
                  href={getWhatsAppUrl("Hi RSDC Buildcon, I would like to schedule a consultation.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-4 py-2.5 text-xs font-semibold text-white hover:opacity-95"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Studio
                </a>
                <a
                  href={officeLocations[0].mapQuery}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line-strong px-4 py-2.5 text-xs font-semibold text-ink hover:bg-canvas"
                >
                  Open Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Native Form (Replacing Low-Contrast Google Form) */}
          <div className="lg:col-span-7">
            <InlineQuoteForm />
          </div>
        </div>

        {/* Verified Partner Locations (Fixing Duplicate Map Links!) */}
        <div className="space-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brass-dark">
              Regional Offices &amp; Partner Studios
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink mt-1">
              Our Locations Across Chhattisgarh, Jharkhand &amp; Bihar
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {officeLocations.map((loc) => (
              <div
                key={loc.slug}
                className="rounded-2xl border border-line bg-surface p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brass-dark">
                    {loc.role}
                  </span>
                  <h3 className="text-lg font-bold text-ink">
                    {loc.city}, {loc.state}
                  </h3>
                  <p className="text-xs text-ink-secondary leading-relaxed">{loc.address}</p>
                  <a
                    href={loc.phoneHref}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-ink hover:text-brass-dark pt-1 tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5 text-brass" />
                    {loc.phone}
                  </a>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-line text-xs">
                  <a
                    href={loc.mapQuery}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-brass-dark hover:underline"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    View {loc.city} Map
                  </a>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="font-semibold text-ink hover:text-brass-dark"
                  >
                    City Page →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-ink text-center">
            Frequently Asked Questions
          </h2>
          <FaqAccordion />
        </div>
      </section>
    </div>
  );
}
