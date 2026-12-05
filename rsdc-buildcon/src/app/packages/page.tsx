import type { Metadata } from "next";
import { Check, FileDown } from "lucide-react";
import { PackageComparisonMatrix } from "@/components/PackageComparisonMatrix";
import { FaqAccordion } from "@/components/PortfolioGallery";
import { QuoteTriggerButton } from "@/components/QuoteHelpers";
import { designOnlyPackages } from "@/data/packages";
import { getWhatsAppUrl } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Construction & Architectural Design Packages (₹900 – ₹1,700/sqft)",
  description:
    "Compare RSDC Buildcon's transparent Civil Work (₹900/sqft), Standard Turnkey (₹1,400/sqft), and Premium Turnkey (₹1,700/sqft) construction specifications in Bhilai, Durg & Raipur, plus ₹2/sqft Vastu design packages.",
  alternates: { canonical: "/packages" },
};

export default function PackagesPage() {
  return (
    <div className="bg-canvas pb-20">
      {/* Page Header */}
      <section className="bg-charcoal text-white py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-brass">
            Transparent Pricing &amp; Material Specs
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white">
            Home Construction &amp; Architectural Design Packages
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            Every material brand, tile budget, sanitary fixture allowance, and warranty clause documented clearly upfront—no vague verbal quotes.
          </p>
        </div>
      </section>

      {/* Construction Packages & Matrix */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <PackageComparisonMatrix />
      </section>

      {/* Design-Only Packages (Pan-India) */}
      <section className="bg-surface border-y border-line py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-forest">
                Pan-India &amp; NRI Online Design
              </p>
              <h2 className="text-3xl font-bold text-ink mt-1">
                Architectural Design &amp; Vastu House Plan Packages
              </h2>
              <p className="text-sm text-ink-secondary mt-2">
                Already have a local contractor? Order precision 2D Vastu layouts, photorealistic 3D elevations, and engineer-stamped structural &amp; MEP drawings delivered online anywhere in India.
              </p>
            </div>
            <a
              href={getWhatsAppUrl("Hi RSDC Buildcon, please share a redacted Sample 2D/3D/Structural Drawing Set PDF.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-canvas px-4 py-2.5 text-xs font-semibold text-ink hover:border-brass shrink-0"
            >
              <FileDown className="h-4 w-4 text-brass" />
              Request Sample Drawing Set PDF
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {designOnlyPackages.map((dp) => (
              <div
                key={dp.name}
                className={`rounded-2xl border p-6 sm:p-7 flex flex-col justify-between ${
                  dp.featured
                    ? "border-brass bg-canvas shadow-md"
                    : "border-line bg-canvas/50"
                }`}
              >
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Turnaround: {dp.turnaround}
                    </p>
                    <h3 className="text-xl font-bold text-ink mt-1">{dp.name}</h3>
                  </div>

                  <div className="pb-4 border-b border-line tabular-nums">
                    <span className="font-display text-3xl font-bold text-ink">{dp.price}</span>
                    <span className="block text-xs font-medium text-brass-dark mt-1">{dp.minFee}</span>
                  </div>

                  <ul className="space-y-2.5">
                    {dp.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                        <Check className="h-4 w-4 text-forest shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <QuoteTriggerButton
                  prefill={{
                    service: "Architectural Design",
                    contextNote: `${dp.name} (${dp.price}, ${dp.minFee})`,
                  }}
                  className={`mt-6 w-full rounded-xl py-3 text-xs font-semibold transition-colors ${
                    dp.featured
                      ? "bg-brass text-white hover:bg-brass-dark"
                      : "bg-charcoal text-white hover:bg-charcoal-light"
                  }`}
                >
                  Order {dp.name}
                </QuoteTriggerButton>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-16 space-y-6">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-ink">
            Frequently Asked Questions on Pricing &amp; Contracts
          </h2>
        </div>
        <FaqAccordion />
      </section>
    </div>
  );
}
