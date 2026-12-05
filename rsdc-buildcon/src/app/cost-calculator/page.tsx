import type { Metadata } from "next";
import { ConstructionCostCalculator } from "@/components/ConstructionCostCalculator";
import { FaqAccordion } from "@/components/PortfolioGallery";

export const metadata: Metadata = {
  title: "House Construction Cost Calculator — Bhilai, Durg & Raipur",
  description:
    "Calculate your exact home construction budget for Bhilai, Durg & Raipur across Civil (₹900/sqft), Standard (₹1,400/sqft), and Premium (₹1,700/sqft) packages with boundary wall, sump, and milestone schedules.",
  alternates: { canonical: "/cost-calculator" },
};

export default async function CostCalculatorPage({
  searchParams,
}: {
  searchParams: Promise<{ pkg?: string }>;
}) {
  const params = await searchParams;
  const initialPkg =
    params.pkg === "civil" || params.pkg === "standard" || params.pkg === "premium"
      ? params.pkg
      : "standard";

  return (
    <div className="bg-canvas pb-20">
      <section className="bg-charcoal text-white py-14 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-brass">
            Native Interactive Estimator
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white">
            Home Construction Cost Calculator
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            Enter your plot area, floors, package tier, boundary wall length, and utility tanks to get an instant itemized budget and milestone payment schedule.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <ConstructionCostCalculator mode="full" initialPackage={initialPkg} />
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        <h2 className="text-2xl font-bold text-ink text-center">
          Budgeting &amp; Payment Schedule FAQs
        </h2>
        <FaqAccordion />
      </section>
    </div>
  );
}
