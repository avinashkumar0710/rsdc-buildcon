import type { Metadata } from "next";
import Link from "next/link";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { QuoteTriggerButton } from "@/components/QuoteHelpers";

const portfolioMetadata: Metadata = {
  title: "Projects Portfolio — Completed Turnkey Homes, Ongoing Sites & Architecture",
  description:
    "Explore RSDC Buildcon's completed turnkey homes, live ongoing construction sites, 3D residential architecture, commercial buildings, luxury interiors, and farmhouses across Bhilai, Durg & Raipur.",
  alternates: { canonical: "/projects" },
};

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}): Promise<Metadata> {
  const params = await searchParams;

  if (params.category !== "residential") {
    return portfolioMetadata;
  }

  return {
    ...portfolioMetadata,
    title: "Residential House Designs & Elevations",
    description:
      "Explore residential house elevations, architectural concepts, and completed homes designed and built by RSDC Buildcon.",
    alternates: { canonical: "/projects?category=residential" },
  };
}

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const isResidential = params.category === "residential";

  return (
    <div className="bg-canvas pb-20">
      <section
        className={`bg-charcoal text-white ${
          isResidential ? "pt-20 pb-14" : "py-14"
        } border-b border-white/10`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-brass">
              {isResidential
                ? "Our Designs Gallery | RSDC Buildcon"
                : "200+ Designs · 15+ Turnkey Homes"}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white">
              {isResidential
                ? "Residential / House"
                : "Architectural & Turnkey Construction Portfolio"}
            </h1>
            <p className="text-sm sm:text-base text-white/75">
              {isResidential
                ? "Explore residential house elevations and homes designed and built by RSDC Buildcon."
                : "Filter by completed turnkey residences, active ongoing construction sites with live stage trackers, commercial architecture, turnkey interiors, and weekend farmhouses."}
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
        {isResidential && (
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-sm text-ink-muted"
          >
            <Link href="/" className="transition-colors hover:text-brass-dark">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/design" className="transition-colors hover:text-brass-dark">
              Design
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-medium text-ink">
              Residential
            </span>
          </nav>
        )}
        <PortfolioGallery initialCategory={params.category} />
      </section>
    </div>
  );
}
