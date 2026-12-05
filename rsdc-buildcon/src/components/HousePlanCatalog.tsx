"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Compass, Layers, BedDouble, Car, CheckCircle2, Search, ArrowRight } from "lucide-react";
import { housePlans, PlotFacing } from "@/data/housePlans";
import { useQuoteModal } from "./QuoteModalContext";

interface HousePlanCatalogProps {
  initialFacing?: string;
  limit?: number;
  facingPlanImages: Record<PlotFacing, string[]>;
}

const PLAN_FACINGS: PlotFacing[] = ["East", "West", "North", "South"];
const FACINGS: ("All" | PlotFacing)[] = ["All", ...PLAN_FACINGS];
const FLOOR_FILTERS = ["All", "G", "G+1", "G+2"] as const;
const AREA_BANDS = [
  { id: "all", label: "All Plot Sizes" },
  { id: "under1000", label: "Under 1,000 sq.ft." },
  { id: "1000to1500", label: "1,000 – 1,500 sq.ft." },
  { id: "above1500", label: "1,500+ sq.ft." },
] as const;

export function HousePlanCatalog({ initialFacing, limit, facingPlanImages }: HousePlanCatalogProps) {
  const { openQuoteModal } = useQuoteModal();

  const normalizedInitial: "All" | PlotFacing =
    initialFacing && ["east", "west", "north", "south"].includes(initialFacing.toLowerCase())
      ? ((initialFacing[0].toUpperCase() + initialFacing.slice(1).toLowerCase()) as PlotFacing)
      : "All";

  const [facing, setFacing] = useState<"All" | PlotFacing>(normalizedInitial);
  const [floorFilter, setFloorFilter] = useState<(typeof FLOOR_FILTERS)[number]>("All");
  const [areaBand, setAreaBand] = useState<(typeof AREA_BANDS)[number]["id"]>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const res = housePlans.filter((p) => {
      if (facing !== "All" && p.facing !== facing) return false;
      if (floorFilter !== "All" && p.floors !== floorFilter) return false;
      if (areaBand === "under1000" && p.plotAreaSqft >= 1000) return false;
      if (areaBand === "1000to1500" && (p.plotAreaSqft < 1000 || p.plotAreaSqft > 1500)) return false;
      if (areaBand === "above1500" && p.plotAreaSqft <= 1500) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${p.code} ${p.title} ${p.widthFt}x${p.depthFt} ${p.facing} ${p.bhk}bhk`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    return limit ? res.slice(0, limit) : res;
  }, [facing, floorFilter, areaBand, query, limit]);

  const facingImageGroups = useMemo(() => {
    const directions: PlotFacing[] = facing === "All" ? PLAN_FACINGS : [facing];
    return directions
      .map((direction) => ({ direction, images: facingPlanImages[direction] }))
      .filter((group) => group.images.length > 0);
  }, [facing, facingPlanImages]);

  const facingImageCount = facingImageGroups.reduce((total, group) => total + group.images.length, 0);

  return (
    <div className="space-y-6">
      {/* Filter Controls */}
      <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5 space-y-4 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Facing Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted mr-1">
              Facing:
            </span>
            {FACINGS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFacing(f)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  facing === f
                    ? "bg-charcoal text-white"
                    : "bg-canvas text-ink-secondary border border-line hover:border-brass"
                }`}
              >
                {f === "All" ? "All Directions" : `${f} Facing`}
              </button>
            ))}
          </div>

          {/* Search Input */}
          {!limit && (
            <div className="relative w-full lg:w-64">
              <Search className="h-4 w-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 30x40, E-14, 4BHK..."
                aria-label="Search house plans"
                className="w-full rounded-xl border border-line-strong bg-canvas pl-9 pr-3 py-2 text-xs text-ink focus:border-brass focus:outline-none"
              />
            </div>
          )}
        </div>

        {!limit && (
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-line">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted mr-1">
                Floors:
              </span>
              {FLOOR_FILTERS.map((fl) => (
                <button
                  key={fl}
                  type="button"
                  onClick={() => setFloorFilter(fl)}
                  className={`rounded-lg px-3 py-1 text-xs font-medium border transition-colors ${
                    floorFilter === fl
                      ? "border-brass bg-brass-soft text-brass-dark font-semibold"
                      : "border-line bg-canvas text-ink-secondary hover:text-ink"
                  }`}
                >
                  {fl === "All" ? "All" : fl}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted mr-1">
                Plot Size:
              </span>
              {AREA_BANDS.map((band) => (
                <button
                  key={band.id}
                  type="button"
                  onClick={() => setAreaBand(band.id)}
                  className={`rounded-lg px-3 py-1 text-xs font-medium border transition-colors ${
                    areaBand === band.id
                      ? "border-brass bg-brass-soft text-brass-dark font-semibold"
                      : "border-line bg-canvas text-ink-secondary hover:text-ink"
                  }`}
                >
                  {band.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Results Count */}
      {!limit && (
        <div className="flex items-center justify-between text-xs text-ink-muted">
          <span>
            Showing <strong className="text-ink">{filtered.length}</strong> Vastu-compliant house plans
          </span>
          {(facing !== "All" || floorFilter !== "All" || areaBand !== "all" || query) && (
            <button
              type="button"
              onClick={() => {
                setFacing("All");
                setFloorFilter("All");
                setAreaBand("all");
                setQuery("");
              }}
              className="font-semibold text-brass-dark hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>
      )}

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-line bg-surface p-10 text-center space-y-3">
          <p className="text-base font-bold text-ink">No preset plans match that exact filter.</p>
          <p className="text-sm text-ink-muted max-w-md mx-auto">
            We customize 2D Vastu floor plans for any irregular or exact plot dimension across India starting at ₹2/sq.ft.
          </p>
          <button
            type="button"
            onClick={() =>
              openQuoteModal({
                service: "Architectural Design",
                contextNote: `Custom House Plan Request (${query || facing})`,
              })
            }
            className="inline-flex items-center gap-2 rounded-xl bg-brass px-5 py-2.5 text-xs font-semibold text-white hover:bg-brass-dark"
          >
            Request Custom Plan for My Plot
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((plan) => (
            <article
              key={plan.slug}
              className="group flex flex-col rounded-2xl border border-line bg-surface overflow-hidden shadow-xs hover:shadow-md transition-shadow"
            >
              <Link href={`/house-plans/${plan.slug}`} className="relative aspect-[4/3] overflow-hidden bg-charcoal">
                <img
                  src={plan.image}
                  alt={plan.title}
                  className="h-full w-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="rounded-md bg-charcoal/85 backdrop-blur-xs px-2.5 py-1 text-xs font-bold text-white tabular-nums">
                    {plan.code}
                  </span>
                  <span className="rounded-md bg-surface/95 px-2.5 py-1 text-xs font-semibold text-ink tabular-nums">
                    {plan.widthFt}&apos; × {plan.depthFt}&apos;
                  </span>
                </div>
                {plan.vastuCompliant && (
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-md bg-forest/90 px-2.5 py-1 text-[11px] font-semibold text-white">
                    <CheckCircle2 className="h-3 w-3" />
                    Vastu
                  </span>
                )}
              </Link>

              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between text-xs text-ink-muted mb-1.5">
                  <span className="inline-flex items-center gap-1 font-medium text-brass-dark">
                    <Compass className="h-3.5 w-3.5" />
                    {plan.facing} Facing
                  </span>
                  <span className="tabular-nums font-medium">{plan.plotAreaSqft.toLocaleString("en-IN")} sq.ft. plot</span>
                </div>

                <Link href={`/house-plans/${plan.slug}`}>
                  <h3 className="text-base font-bold text-ink group-hover:text-brass-dark transition-colors">
                    {plan.title}
                  </h3>
                </Link>
                <p className="text-xs text-ink-secondary mt-1.5 line-clamp-2 flex-1">
                  {plan.summary}
                </p>

                <div className="grid grid-cols-3 gap-2 my-4 py-3 border-y border-line text-xs text-ink-secondary tabular-nums">
                  <div className="flex items-center gap-1.5">
                    <BedDouble className="h-3.5 w-3.5 text-brass shrink-0" />
                    <span>{plan.bhk} BHK</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 text-brass shrink-0" />
                    <span>{plan.floors}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Car className="h-3.5 w-3.5 text-brass shrink-0" />
                    <span className="truncate">{plan.parking.split("+")[0]}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <div className="tabular-nums">
                    <span className="block text-[11px] text-ink-muted">2D Plan Fee</span>
                    <span className="text-sm font-bold text-ink">
                      ₹{plan.estimatedDesignFee.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/house-plans/${plan.slug}`}
                      className="rounded-lg border border-line-strong px-3 py-2 text-xs font-semibold text-ink hover:bg-canvas"
                    >
                      Details
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        openQuoteModal({
                          service: "Architectural Design",
                          plotSize: `${plan.widthFt} × ${plan.depthFt} ft (${plan.facing} Facing)`,
                          contextNote: `Customize House Plan ${plan.code} — ${plan.title}`,
                        })
                      }
                      className="rounded-lg bg-brass px-3 py-2 text-xs font-semibold text-white hover:bg-brass-dark"
                    >
                      Customize
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <section className="mt-14 border-t border-line pt-10" aria-labelledby="facing-plan-images">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-brass-dark">
              Additional Plan Drawings
            </p>
            <h2 id="facing-plan-images" className="font-display text-2xl font-bold text-ink">
              Floor Plan Images by Facing
            </h2>
            <p className="max-w-2xl text-sm text-ink-secondary">
              Browse the uploaded drawings by direction. The Facing filter above applies here; plot size and floor filters apply to the catalog cards.
            </p>
          </div>
          <span className="text-sm font-semibold text-ink-muted">
            {facingImageCount} drawings
          </span>
        </div>

        {facingImageGroups.length === 0 ? (
          <p className="mt-6 rounded-xl border border-line bg-surface p-6 text-sm text-ink-muted">
            No floor plan images are available for this direction yet.
          </p>
        ) : (
          <div className="mt-8 space-y-10">
            {facingImageGroups.map(({ direction, images }) => (
              <section key={direction} aria-labelledby={`facing-${direction.toLowerCase()}-images`}>
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <h3
                    id={`facing-${direction.toLowerCase()}-images`}
                    className="text-lg font-bold text-ink"
                  >
                    {direction} Facing
                  </h3>
                  <span className="text-xs font-medium text-ink-muted">
                    {images.length} drawings
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {images.map((image, index) => (
                    <a
                      key={image}
                      href={image}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${direction}-facing floor plan drawing ${index + 1} in a new tab`}
                      className="group overflow-hidden rounded-xl border border-line bg-surface"
                    >
                      <div className="relative aspect-[4/3] bg-white">
                        <Image
                          src={image}
                          alt={`${direction}-facing floor plan drawing ${index + 1}`}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <p className="border-t border-line px-3 py-2 text-xs font-medium text-ink-secondary">
                        {direction} Facing · Drawing {String(index + 1).padStart(2, "0")}
                      </p>
                    </a>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
