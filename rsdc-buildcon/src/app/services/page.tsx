import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Building2, Paintbrush, ClipboardCheck } from "lucide-react";
import { QuoteTriggerButton } from "@/components/QuoteHelpers";

export const metadata: Metadata = {
  title: "Our Services — Architecture, Turnkey Construction, Interiors & PMC",
  description:
    "Explore RSDC Buildcon's 4 core disciplines: Pan-India Architectural Design, Turnkey Home Construction in Bhilai/Durg/Raipur, Interior Design, and Project Management Consultancy (PMC).",
  alternates: { canonical: "/services" },
};

const serviceCards = [
  {
    href: "/services/architecture",
    icon: Compass,
    eyebrow: "Pan-India & NRI Online Studio",
    title: "Architectural Design & Vastu House Plans",
    pricing: "Starting ₹2 / sq.ft. (Min ₹2,000)",
    image: "/images/proposed-3d-duplex.jpg",
    summary:
      "Custom 2D Vastu floor plans, photorealistic 3D front elevations, structural RCC drawings, and complete electrical/plumbing layouts for residential, commercial, and farmhouse plots.",
  },
  {
    href: "/services/construction",
    icon: Building2,
    eyebrow: "Bhilai · Durg · Raipur",
    title: "Turnkey Home Construction & Civil Work",
    pricing: "₹900 / ₹1,400 / ₹1,700 per sq.ft.",
    image: "/images/actual-completed-duplex.jpg",
    summary:
      "End-to-end civil shell or ready-to-move turnkey residences built under written brand schedules, daily engineer supervision, milestone billing, and up to 10-year structural warranty.",
  },
  {
    href: "/services/interior",
    icon: Paintbrush,
    eyebrow: "Bhilai · Durg · Raipur",
    title: "Turnkey Residential & Commercial Interiors",
    pricing: "Custom Turnkey Execution",
    image: "/images/luxury-interior.jpg",
    summary:
      "Warm contemporary living rooms, ergonomic modular kitchens, floor-to-ceiling wardrobes, fluted wood paneling, and concealed false-ceiling lighting visualized in 3D before execution.",
  },
  {
    href: "/services/project-management",
    icon: ClipboardCheck,
    eyebrow: "Chhattisgarh & Partner Cities",
    title: "Project Management Consultancy (PMC)",
    pricing: "Independent Owner's Representative",
    image: "/images/ongoing-rcc-site.jpg",
    summary:
      "Municipal/T&CP building permissions, itemized BOQ preparation, material procurement audits, and independent quality & contractor billing supervision.",
  },
];

export default function ServicesIndexPage() {
  return (
    <div className="bg-canvas pb-20">
      <section className="bg-charcoal text-white py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-brass">
            Four Integrated Disciplines
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white">
            Architecture, Construction, Interiors &amp; PMC
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            Engage RSDC Buildcon for a single specialized discipline—like ₹2/sq.ft. Vastu plans—or as your single-point turnkey partner from bare plot to handover.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {serviceCards.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.href}
                href={s.href}
                className="group flex flex-col rounded-2xl border border-line bg-surface overflow-hidden shadow-xs hover:shadow-md transition-all"
              >
                <div className="aspect-[16/10] bg-charcoal overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="h-full w-full object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-brass-dark">
                        <Icon className="h-4 w-4" />
                        {s.eyebrow}
                      </span>
                      <span className="font-semibold text-forest tabular-nums">{s.pricing}</span>
                    </div>
                    <h2 className="text-xl font-bold text-ink group-hover:text-brass-dark transition-colors">
                      {s.title}
                    </h2>
                    <p className="text-sm text-ink-secondary leading-relaxed">{s.summary}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brass-dark pt-2">
                    Explore {s.title.split("&")[0].trim()}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="rounded-2xl bg-charcoal text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brass">Not Sure Where to Start?</p>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Talk Directly With Principal Architect Rohit Singh&apos;s Team
            </h2>
          </div>
          <QuoteTriggerButton className="rounded-xl bg-brass px-6 py-3 text-sm font-semibold text-white hover:bg-brass-dark shrink-0">
            Book Free Consultation
          </QuoteTriggerButton>
        </div>
      </section>
    </div>
  );
}
