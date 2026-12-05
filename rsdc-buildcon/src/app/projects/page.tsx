import type { Metadata } from "next";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { QuoteTriggerButton } from "@/components/QuoteHelpers";

export const metadata: Metadata = {
  title: "Projects Portfolio — Completed Turnkey Homes, Ongoing Sites & Architecture",
  description:
    "Explore RSDC Buildcon's completed turnkey homes, live ongoing construction sites, 3D residential architecture, commercial buildings, luxury interiors, and farmhouses across Bhilai, Durg & Raipur.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="bg-canvas pb-20">
      <section className="bg-charcoal text-white py-14 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-brass">
              200+ Designs · 15+ Turnkey Homes
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white">
              Architectural &amp; Turnkey Construction Portfolio
            </h1>
            <p className="text-sm sm:text-base text-white/75">
              Filter by completed turnkey residences, active ongoing construction sites with live stage trackers, commercial architecture, turnkey interiors, and weekend farmhouses.
            </p>
          </div>
          <QuoteTriggerButton
            prefill={{ service: "Turnkey Construction", contextNote: "Start a project similar to portfolio" }}
            className="rounded-xl bg-brass px-6 py-3 text-sm font-semibold text-white hover:bg-brass-dark transition-colors shrink-0 self-start lg:self-auto"
          >
            Discuss Your Project
          </QuoteTriggerButton>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <PortfolioGallery initialCategory={params.category} />
      </section>
    </div>
  );
}
