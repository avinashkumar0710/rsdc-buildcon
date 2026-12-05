"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, ChevronUp, Calculator, FileDown, MessageCircle } from "lucide-react";
import {
  constructionPackages,
  packageSpecificationMatrix,
  ConstructionPackage,
} from "@/data/packages";
import { getWhatsAppUrl } from "@/data/siteConfig";
import { useQuoteModal } from "./QuoteModalContext";

interface PackageComparisonMatrixProps {
  compact?: boolean;
}

export function PackageComparisonMatrix({ compact = false }: PackageComparisonMatrixProps) {
  const { openQuoteModal } = useQuoteModal();
  const [expandedRows, setExpandedRows] = useState<string[]>([
    "Design & Drawings",
    "Structure, Steel & Cement",
    "Flooring & Staircase",
  ]);
  const [mobilePkg, setMobilePkg] = useState<ConstructionPackage["id"]>("standard");

  const toggleRow = (category: string) => {
    setExpandedRows((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  const expandAll = () => setExpandedRows(packageSpecificationMatrix.map((r) => r.category));
  const collapseAll = () => setExpandedRows([]);

  return (
    <div className="space-y-10">
      {/* 3 Package Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {constructionPackages.map((pkg) => {
          const isPopular = pkg.id === "standard";
          return (
            <div
              key={pkg.id}
              className={`relative flex flex-col rounded-2xl border p-6 sm:p-7 transition-shadow ${
                isPopular
                  ? "border-brass bg-surface shadow-lg"
                  : "border-line bg-surface shadow-xs hover:shadow-md"
              }`}
            >
              {pkg.badge && (
                <span className="absolute -top-3 left-6 rounded-md bg-brass px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  {pkg.badge}
                </span>
              )}

              <div className="pb-5 border-b border-line">
                <p className="text-xs font-semibold uppercase tracking-widest text-ink-muted">
                  Bhilai · Durg · Raipur
                </p>
                <h3 className="text-xl font-bold text-ink mt-1">{pkg.name}</h3>
                <p className="text-sm text-ink-secondary mt-1.5 min-h-[40px]">{pkg.tagline}</p>
                <div className="mt-4 flex items-baseline gap-1.5 tabular-nums">
                  <span className="font-display text-4xl font-bold text-ink">
                    ₹{pkg.ratePerSqft.toLocaleString("en-IN")}
                  </span>
                  <span className="text-sm font-medium text-ink-muted">/ sq.ft. (incl. material)</span>
                </div>
              </div>

              <div className="py-5 flex-1 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Key Inclusions
                </p>
                <ul className="space-y-2.5">
                  {pkg.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                      <Check className="h-4 w-4 text-forest shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-line space-y-2.5">
                <p className="text-xs text-ink-muted">{pkg.idealFor}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      openQuoteModal({
                        service: "Turnkey Construction",
                        contextNote: `${pkg.name} Package (₹${pkg.ratePerSqft}/sqft)`,
                      })
                    }
                    className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
                      isPopular
                        ? "bg-brass text-white hover:bg-brass-dark"
                        : "bg-charcoal text-white hover:bg-charcoal-light"
                    }`}
                  >
                    Book {pkg.name}
                  </button>
                  <Link
                    href={`/cost-calculator?pkg=${pkg.id}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line-strong px-4 py-2.5 text-xs font-semibold text-ink hover:bg-canvas transition-colors"
                  >
                    <Calculator className="h-3.5 w-3.5 text-brass" />
                    Estimate Cost
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Side-by-Side Specification Matrix */}
      {!compact && (
        <div className="rounded-2xl border border-line bg-surface overflow-hidden shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line bg-canvas px-6 py-5">
            <div>
              <h3 className="text-lg font-bold text-ink">
                Full Material & Workmanship Specification Comparison
              </h3>
              <p className="text-xs text-ink-muted mt-0.5">
                Every brand and grade locked in writing before excavation starts.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={expandAll}
                className="rounded-lg border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:bg-subtle"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="rounded-lg border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:bg-subtle"
              >
                Collapse All
              </button>
              <a
                href={getWhatsAppUrl("Hi RSDC Buildcon, please share the detailed PDF Construction Package Brochure (₹900 / ₹1,400 / ₹1,700 per sqft).")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-forest px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-95"
              >
                <FileDown className="h-3.5 w-3.5" />
                Get Spec PDF on WhatsApp
              </a>
            </div>
          </div>

          {/* Mobile Package Switcher */}
          <div className="lg:hidden border-b border-line p-4 bg-surface">
            <div className="grid grid-cols-3 gap-2 rounded-xl bg-canvas p-1 border border-line">
              {constructionPackages.map((pkg) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setMobilePkg(pkg.id)}
                  className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                    mobilePkg === pkg.id
                      ? "bg-charcoal text-white"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {pkg.name.split(" ")[0]} · ₹{pkg.ratePerSqft}
                </button>
              ))}
            </div>
            <div className="mt-4 divide-y divide-line">
              {packageSpecificationMatrix.map((row) => (
                <div key={row.category} className="py-3.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-brass-dark">
                    {row.category}
                  </p>
                  <p className="text-sm text-ink-secondary mt-1 leading-relaxed">
                    {row[mobilePkg]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop 4-Column Accordion Table */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-12 border-b border-line bg-subtle/60 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-ink-muted">
              <div className="col-span-3">Specification Category</div>
              <div className="col-span-3">Civil Work (₹900/sqft)</div>
              <div className="col-span-3 text-brass-dark">Standard Turnkey (₹1,400/sqft)</div>
              <div className="col-span-3">Premium Turnkey (₹1,700/sqft)</div>
            </div>

            <div className="divide-y divide-line">
              {packageSpecificationMatrix.map((row) => {
                const open = expandedRows.includes(row.category);
                return (
                  <div key={row.category}>
                    <button
                      type="button"
                      onClick={() => toggleRow(row.category)}
                      className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-canvas/70 transition-colors"
                    >
                      <span className="font-semibold text-sm text-ink">{row.category}</span>
                      {open ? (
                        <ChevronUp className="h-4 w-4 text-ink-muted" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-ink-muted" />
                      )}
                    </button>
                    {open && (
                      <div className="grid grid-cols-12 gap-4 px-6 pb-5 text-sm text-ink-secondary leading-relaxed">
                        <div className="col-span-3 text-xs text-ink-muted">
                          Included brand & execution scope
                        </div>
                        <div className="col-span-3 rounded-lg bg-canvas p-3 border border-line/70">
                          {row.civil}
                        </div>
                        <div className="col-span-3 rounded-lg bg-brass-soft/50 p-3 border border-brass/30 text-ink">
                          {row.standard}
                        </div>
                        <div className="col-span-3 rounded-lg bg-canvas p-3 border border-line/70">
                          {row.premium}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {compact && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-line bg-surface px-6 py-5">
          <div>
            <p className="text-sm font-bold text-ink">
              Want to inspect exact cement, steel, tile, sanitary & paint brands per package?
            </p>
            <p className="text-xs text-ink-muted mt-0.5">
              Compare all 9 specification categories side-by-side or request the full BOQ brochure.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/packages"
              className="rounded-xl bg-charcoal px-5 py-2.5 text-xs font-semibold text-white hover:bg-charcoal-light transition-colors"
            >
              View Full Comparison Matrix
            </Link>
            <a
              href={getWhatsAppUrl("Hi RSDC Buildcon, please share the full PDF specification sheet for your construction packages.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-line-strong px-4 py-2.5 text-xs font-semibold text-ink hover:bg-canvas"
            >
              <MessageCircle className="h-3.5 w-3.5 text-forest" />
              WhatsApp Brochure
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
