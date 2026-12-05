import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, ArrowDown, Calculator } from "lucide-react";
import { PackageComparisonMatrix } from "@/components/PackageComparisonMatrix";
import { ProcessTimeline } from "@/components/PortfolioGallery";
import { MaterialPartnerBadges } from "@/components/MaterialPartnerBadges";
import { constructionSteps } from "@/data/content";
import { QuoteTriggerButton } from "@/components/QuoteHelpers";

export const metadata: Metadata = {
  title: "Turnkey Home Construction in Bhilai, Durg & Raipur (₹900–₹1,700/sqft)",
  description:
    "Fixed-rate Civil Work (₹900/sqft), Standard Turnkey (₹1,400/sqft), and Premium Turnkey (₹1,700/sqft) home construction in Bhilai, Durg & Raipur with certified brands and daily site supervision.",
  alternates: { canonical: "/services/construction" },
};

const qualityStandards = [
  { name: "Architect-Led Planning", desc: "Coordinate architectural, structural, and services drawings with construction so the site team can build from an agreed plan." },
  { name: "Brand-Specified Packages", desc: "Compare the stated material brands, finish allowances, and workmanship scope for Civil Work, Standard Turnkey, and Premium Turnkey." },
  { name: "Engineer-Verified Concrete & Steel", desc: "Every footing, column, and slab reinforcement is checked against structural drawings prior to concrete pour." },
  { name: "Crack & Dampness Prevention", desc: "Anti-termite soil treatment, DPC barrier, chicken mesh over all electrical/plumbing chases, and chemical waterproofing." },
  { name: "Dedicated Site Supervision", desc: "Full-time site supervision plus weekly WhatsApp stage photo & video updates for busy families and NRIs." },
  { name: "Fixed Milestone Billing", desc: "Stage-linked payments triggered only after each construction phase passes inspection—zero arbitrary lump sums." },
];

export default function ConstructionServicePage() {
  return (
    <div className="bg-canvas pb-20">
      <div className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-xs text-ink-muted">
          <Link href="/" className="hover:text-ink">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-ink">Services</Link>
          <span>/</span>
          <span className="text-ink font-semibold">Turnkey Construction</span>
        </div>
      </div>

      <section className="bg-charcoal text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-brass">
              Local Turnkey Execution · Bhilai · Durg · Raipur
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
              Turnkey Home Construction &amp; Civil Execution
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
              Build your dream home under a written, brand-specified per-sq.ft. contract—combining Principal Architect Rohit Singh&apos;s design oversight with disciplined daily civil engineering.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/cost-calculator"
                className="inline-flex items-center gap-2 rounded-xl bg-brass px-6 py-3 text-sm font-semibold text-white hover:bg-brass-dark"
              >
                <Calculator className="h-4 w-4" />
                Calculate Construction Cost
              </Link>
              <QuoteTriggerButton
                prefill={{ service: "Turnkey Construction" }}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Book Free Site Visit
                <ArrowRight className="h-4 w-4" />
              </QuoteTriggerButton>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 aspect-[4/3] shadow-xl">
              <img src="/images/actual-completed-duplex.jpg" alt="Completed turnkey duplex constructed by RSDC Buildcon" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Packages */}
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-ink">3 Distinct Construction Packages</h2>
          <PackageComparisonMatrix compact />
          <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-ink">Need a project-specific estimate?</h3>
              <p className="max-w-3xl text-sm leading-relaxed text-ink-secondary">
                Final pricing depends on the approved plan, built-up area, site conditions, and selected finishes. Site-specific work and statutory fees may be outside package scope; we confirm inclusions and exclusions in the estimate before work begins.
              </p>
            </div>
            <Link
              href="/cost-calculator"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brass px-5 py-3 text-sm font-semibold text-white hover:bg-brass-dark"
            >
              <Calculator className="h-4 w-4" />
              Estimate Your Cost
            </Link>
          </div>
        </div>

        {/* 6-Phase Process */}
        <div className="space-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brass-dark">Step-by-Step Quality Control</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink mt-1">Construction Steps - We Follow</h2>
            <p className="max-w-3xl text-sm leading-relaxed text-ink-secondary">
              Follow the six execution phases, then browse the site photos for the individual construction and finishing stages. The exact sequence depends on the approved drawings and site conditions.
            </p>
          </div>
          <ProcessTimeline />
          <div className="space-y-6" aria-label="Construction process photo flowchart">
            {Array.from({ length: Math.ceil(constructionSteps.length / 3) }, (_, rowIndex) => {
              const row = constructionSteps.slice(rowIndex * 3, rowIndex * 3 + 3);
              const reversed = rowIndex % 2 === 1;

              return (
                <div key={rowIndex}>
                  <div className={`flex flex-col gap-4 lg:gap-10 lg:flex-row ${reversed ? "lg:flex-row-reverse" : ""}`}>
                    {row.map((step, itemIndex) => {
                      const stepNumber = rowIndex * 3 + itemIndex + 1;
                      const hasNext = stepNumber < constructionSteps.length;
                      const hasNextInRow = itemIndex < row.length - 1;
                      const focusDelay = `${(stepNumber - 1) * 0.8}s`;

                      return (
                        <div key={step.title} className="relative lg:flex-1">
                          <figure
                            className="construction-flow-step relative overflow-hidden rounded-2xl border border-line bg-surface shadow-xs"
                            style={{ animationDelay: focusDelay }}
                          >
                            <div className="relative aspect-video bg-charcoal">
                              <Image
                                src={step.image}
                                alt={step.title}
                                fill
                                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                                className="construction-flow-image object-cover"
                              />
                              <span aria-hidden="true" className="absolute inset-0 bg-charcoal/15" />
                              <span className="absolute left-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-brass text-sm font-bold text-white shadow">
                                {String(stepNumber).padStart(2, "0")}
                              </span>
                            </div>
                            <figcaption className="flex min-h-16 items-center justify-center p-4 text-center text-sm font-medium text-ink-secondary">
                              {step.title}
                            </figcaption>
                            <span aria-hidden="true" className="construction-flow-focus" />
                          </figure>
                          {hasNextInRow && (
                            <ArrowRight
                              aria-hidden="true"
                              className={`construction-flow-arrow absolute top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 text-brass lg:block ${
                                reversed ? "left-[-2rem] rotate-180" : "right-[-2rem]"
                              }`}
                            />
                          )}
                          {hasNext && (
                            <ArrowDown
                              aria-hidden="true"
                              className="construction-flow-arrow-down mx-auto mt-3 h-6 w-6 text-brass lg:hidden"
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                  {rowIndex < Math.ceil(constructionSteps.length / 3) - 1 && (
                    <div className={`hidden w-1/3 justify-center py-2 lg:flex ${reversed ? "" : "ml-auto"}`}>
                      <ArrowDown aria-hidden="true" className="construction-flow-arrow-down h-6 w-6 text-brass" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Why Choose RSDC */}
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-brass-dark">Quality &amp; Accountability</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink">Why Choose RSDC Buildcon</h2>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {qualityStandards.map((q) => (
              <div key={q.name} className="rounded-2xl border border-line bg-surface p-6 space-y-2">
                <h3 className="text-base font-bold text-ink flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-forest shrink-0" />
                  <span>{q.name}</span>
                </h3>
                <p className="text-sm text-ink-secondary">{q.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Material Partners */}
        <div className="rounded-2xl border border-line bg-surface p-8 text-center space-y-5">
          <p className="text-xs font-bold uppercase tracking-widest text-ink-muted">
            Certified Material Brands Used Across All Sites
          </p>
          <MaterialPartnerBadges variant="canvas" />
        </div>
      </section>
    </div>
  );
}
