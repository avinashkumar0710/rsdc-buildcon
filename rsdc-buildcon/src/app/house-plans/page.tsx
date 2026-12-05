import type { Metadata } from "next";
import { HousePlanCatalog } from "@/components/HousePlanCatalog";
import { QuoteTriggerButton } from "@/components/QuoteHelpers";

export const metadata: Metadata = {
  title: "Vastu House Plans Catalog (₹2/sqft) — Filter by Plot Size & Facing",
  description:
    "Browse and filter East, West, North, and South-facing Vastu house plans (20×40, 25×40, 30×40, 30×50, 40×60) designed by RSDC Buildcon. Customize any floor plan starting at ₹2/sqft (min ₹2,000).",
  alternates: { canonical: "/house-plans" },
};

export default async function HousePlansPage({
  searchParams,
}: {
  searchParams: Promise<{ facing?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="bg-canvas pb-20">
      <section className="bg-charcoal text-white py-14 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-brass">
              2D Vastu Floor Plans · Starting ₹2 / sq.ft. (Min ₹2,000)
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white">
              Vastu-Compliant House Plan Library
            </h1>
            <p className="text-sm sm:text-base text-white/75">
              Filter by plot orientation, plot area, and floors. Every layout can be tailored to your exact site dimensions and family requirements within 2–3 working days.
            </p>
          </div>
          <QuoteTriggerButton
            prefill={{ service: "Architectural Design", contextNote: "Custom Plot Floor Plan Request" }}
            className="rounded-xl bg-brass px-6 py-3 text-sm font-semibold text-white hover:bg-brass-dark transition-colors shrink-0 self-start lg:self-auto"
          >
            Request Custom Plot Plan
          </QuoteTriggerButton>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <HousePlanCatalog initialFacing={params.facing} />
      </section>
    </div>
  );
}
