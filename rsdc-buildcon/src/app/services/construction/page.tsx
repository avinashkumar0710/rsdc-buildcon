import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Calculator,
} from "lucide-react";
import { ProcessTimeline } from "@/components/PortfolioGallery";
import { MaterialPartnerMarquee } from "@/components/MaterialPartnerMarquee";
import { constructionSteps } from "@/data/content";
import { QuoteTriggerButton } from "@/components/QuoteHelpers";

export const metadata: Metadata = {
  title: "Turnkey Home Construction in Bhilai, Durg & Raipur (₹900–₹1,700/sqft)",
  description:
    "Fixed-rate Civil Work (₹900/sqft), Standard Turnkey (₹1,400/sqft), and Premium Turnkey (₹1,700/sqft) home construction in Bhilai, Durg & Raipur with certified brands and daily site supervision.",
  alternates: { canonical: "/services/construction" },
};

const qualityStandards = [
  {
    name: "Team of Professionals",
    desc: "Architects, engineers, and site staff coordinate the plans, technical drawings, and construction work.",
    image: "/images/why-choose/team-professionals.png",
    imageAlt: "Professional portrait representing the RSDC Buildcon project team",
  },
  {
    name: "Creative Designs",
    desc: "Plans and 3D concepts are developed around your plot, lifestyle, and functional requirements.",
    image: "/images/why-choose/creative-designs.png",
    imageAlt: "Contemporary interior design concept",
  },
  {
    name: "Best Quality Materials",
    desc: "Established brands and material specifications are agreed before construction begins.",
    image: "/images/why-choose/quality-materials.png",
    imageAlt: "Construction material samples including bricks, cement, and reinforcement",
  },
  {
    name: "On-Time Construction",
    desc: "Stage-wise planning and progress updates help keep work aligned with agreed milestones.",
    image: "/images/why-choose/on-time-construction.png",
    imageAlt: "Homeowner receiving keys to a house",
  },
  {
    name: "Budget-Friendly Plans",
    desc: "Clear package specifications and milestone billing help align material and finish choices with your budget.",
    image: "/images/why-choose/budget-friendly-plans.png",
    imageAlt: "Illustration about saving money for a home",
  },
  {
    name: "Best Quality in Industry",
    desc: "Structural and finishing work is checked against approved drawings and agreed specifications.",
    image: "/images/why-choose/best-quality.png",
    imageAlt: "Premium quality emblem",
  },
  {
    name: "Use of Latest Technology",
    desc: "Digital drawings, 3D visualizations, and progress photos support coordination from design through construction.",
    image: "/images/why-choose/latest-technology.png",
    imageAlt: "Digital technology visualization for construction",
  },
  {
    name: "User-Oriented Service",
    desc: "Project decisions and updates are tailored to homeowner requirements, with regular communication throughout construction.",
    image: "/images/why-choose/user-oriented-service.png",
    imageAlt: "Family looking at their home",
  },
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
          <div
            className="relative isolate overflow-hidden rounded-2xl border border-charcoal/10 bg-charcoal/10 p-4 sm:p-6 lg:p-8"
            aria-label="Construction process photo flowchart"
          >
            <Image
              src="/images/ongoing-rcc-site.jpg"
              alt=""
              aria-hidden="true"
              fill
              sizes="100vw"
              className="pointer-events-none absolute inset-0 scale-110 object-cover opacity-30 blur-xl"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-canvas/65" />
            <div className="relative z-10 space-y-6">
              {Array.from({ length: Math.ceil(constructionSteps.length / 3) }, (_, rowIndex) => {
                const row = constructionSteps.slice(rowIndex * 3, rowIndex * 3 + 3);
                const reversed = rowIndex % 2 === 1;

                return (
                  <div key={rowIndex}>
                    <div className={`flex flex-col gap-0 lg:gap-10 lg:flex-row ${reversed ? "lg:flex-row-reverse" : ""}`}>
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
                              </div>
                              <figcaption className="min-h-16 p-4 text-center text-sm font-medium text-ink-secondary">
                                <span className="font-bold text-brass-dark">
                                  {String(stepNumber).padStart(2, "0")}.
                                </span>{" "}
                                {step.title}
                              </figcaption>
                              <span aria-hidden="true" className="construction-flow-focus" />
                            </figure>
                            {hasNextInRow && (
                              <ArrowRight
                                aria-hidden="true"
                                className={`construction-flow-arrow absolute top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-brass-dark lg:block ${
                                  reversed
                                    ? "construction-flow-arrow-reverse right-full -rotate-180"
                                    : "left-full"
                                }`}
                              />
                            )}
                            {hasNext && (
                              <ArrowDown
                                aria-hidden="true"
                                className="construction-flow-arrow-down mx-auto block h-5 w-5 text-brass-dark lg:hidden"
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                    {rowIndex < Math.ceil(constructionSteps.length / 3) - 1 && (
                      <div className={`hidden h-8 w-1/3 justify-center lg:flex ${reversed ? "" : "ml-auto"}`}>
                        <ArrowDown aria-hidden="true" className="construction-flow-arrow-down h-5 w-5 text-brass-dark" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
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
              <article
                key={q.name}
                className="grid grid-cols-[40%_1fr] overflow-hidden rounded-2xl border border-line bg-surface"
              >
                <div className="relative min-h-full overflow-hidden bg-brass">
                  <Image
                    src={q.image}
                    alt={q.imageAlt}
                    fill
                    sizes="(min-width: 1280px) 155px, (min-width: 768px) 220px, 40vw"
                    className="object-cover"
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-charcoal/10" />
                </div>
                <div className="space-y-3 p-4 sm:p-5">
                  <h3 className="text-base font-bold text-ink">{q.name}</h3>
                  <p className="text-sm leading-relaxed text-ink-secondary">{q.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Material Partners */}
        <div className="rounded-2xl border border-line bg-surface p-8 text-center space-y-5">
          <p className="text-xs font-bold uppercase tracking-widest text-ink-muted">
            Certified Material Brands Used Across All Sites
          </p>
          <MaterialPartnerMarquee variant="canvas" />
        </div>
      </section>
    </div>
  );
}
