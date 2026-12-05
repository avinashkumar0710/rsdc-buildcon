"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Calculator, MessageCircle, ArrowRight, CheckCircle2, Info } from "lucide-react";
import { constructionPackages } from "@/data/packages";
import { getWhatsAppUrl } from "@/data/siteConfig";
import { useQuoteModal } from "./QuoteModalContext";

interface ConstructionCostCalculatorProps {
  mode?: "full" | "mini";
  initialPackage?: "civil" | "standard" | "premium";
}

function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatLakhs(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  return `₹${(amount / 100000).toFixed(2)} Lakh`;
}

export function ConstructionCostCalculator({
  mode = "full",
  initialPackage = "standard",
}: ConstructionCostCalculatorProps) {
  const { openQuoteModal } = useQuoteModal();

  const [city, setCity] = useState("Bhilai");
  const [plotArea, setPlotArea] = useState(1200);
  const [floors, setFloors] = useState(2); // 1 = G, 2 = G+1, 3 = G+2
  const [coveragePct, setCoveragePct] = useState(85);
  const [pkgId, setPkgId] = useState<"civil" | "standard" | "premium">(initialPackage);

  // Add-ons for full mode
  const [compoundWallRft, setCompoundWallRft] = useState(100);
  const [includeWaterTank, setIncludeWaterTank] = useState(true);
  const [includeSepticTank, setIncludeSepticTank] = useState(true);
  const [includeElevationUpgrade, setIncludeElevationUpgrade] = useState(false);

  const selectedPkg = useMemo(
    () => constructionPackages.find((p) => p.id === pkgId) || constructionPackages[1],
    [pkgId]
  );

  const calc = useMemo(() => {
    const builtUpPerFloor = Math.round((plotArea * coveragePct) / 100);
    const totalBuiltUp = builtUpPerFloor * floors;
    const baseConstructionCost = totalBuiltUp * selectedPkg.ratePerSqft;

    const compoundWallCost = mode === "full" ? compoundWallRft * 1150 : 0;
    const waterTankCost = mode === "full" && includeWaterTank ? 75000 : 0;
    const septicTankCost = mode === "full" && includeSepticTank ? 65000 : 0;
    const elevationCost = mode === "full" && includeElevationUpgrade ? Math.round(totalBuiltUp * 65) : 0;

    const extrasTotal = compoundWallCost + waterTankCost + septicTankCost + elevationCost;
    const grandTotal = baseConstructionCost + extrasTotal;

    const designOnlyFee = Math.max(2000, totalBuiltUp * 2);

    const stages = [
      { label: "Booking, Vastu Layout & Working Drawings", pct: 5, amount: Math.round(grandTotal * 0.05) },
      { label: "Excavation, Footing & Plinth Completion", pct: 15, amount: Math.round(grandTotal * 0.15) },
      { label: "Ground Floor RCC Columns, Beams & Slab", pct: 20, amount: Math.round(grandTotal * 0.2) },
      { label: "Upper Floor Slab & Complete Brickwork", pct: 20, amount: Math.round(grandTotal * 0.2) },
      { label: "Concealed MEP, Waterproofing & Plastering", pct: 15, amount: Math.round(grandTotal * 0.15) },
      { label: "Flooring, Woodwork, Fittings & Handover", pct: 25, amount: grandTotal - Math.round(grandTotal * 0.75) },
    ];

    return {
      builtUpPerFloor,
      totalBuiltUp,
      baseConstructionCost,
      compoundWallCost,
      waterTankCost,
      septicTankCost,
      elevationCost,
      extrasTotal,
      grandTotal,
      designOnlyFee,
      stages,
    };
  }, [
    plotArea,
    coveragePct,
    floors,
    selectedPkg,
    mode,
    compoundWallRft,
    includeWaterTank,
    includeSepticTank,
    includeElevationUpgrade,
  ]);

  const floorLabel = floors === 1 ? "Ground Floor (G)" : `G+${floors - 1} (${floors} Floors)`;

  const whatsappSummary = [
    `Hi RSDC Buildcon, I just used your Construction Cost Calculator:`,
    `• City: ${city}`,
    `• Plot Area: ${plotArea} sq.ft. (${coveragePct}% coverage)`,
    `• Floors: ${floorLabel}`,
    `• Total Built-up Area: ${calc.totalBuiltUp.toLocaleString("en-IN")} sq.ft.`,
    `• Package: ${selectedPkg.name} (₹${selectedPkg.ratePerSqft}/sqft)`,
    `• Estimated Total: ${formatINR(calc.grandTotal)} (${formatLakhs(calc.grandTotal)})`,
    `Please share a detailed BOQ & consultation slot.`,
  ].join("\n");

  if (mode === "mini") {
    return (
      <div className="rounded-2xl border border-white/15 bg-charcoal-light p-6 sm:p-8 text-white">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-brass">
                Instant Budget Estimator
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                Estimate Your Home Construction Cost in 10 Seconds
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-white/75">Plot Area</span>
                  <span className="font-semibold text-brass tabular-nums">
                    {plotArea.toLocaleString("en-IN")} sq.ft.
                  </span>
                </div>
                <input
                  type="range"
                  min={600}
                  max={4000}
                  step={50}
                  value={plotArea}
                  onChange={(e) => setPlotArea(Number(e.target.value))}
                  aria-label="Plot area in square feet"
                  className="arch-range w-full"
                />
              </div>

              <div>
                <label className="block text-xs text-white/75 mb-1.5">Number of Floors</label>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFloors(f)}
                      className={`rounded-lg py-2 text-xs font-semibold border transition-colors ${
                        floors === f
                          ? "bg-brass border-brass text-white"
                          : "border-white/15 bg-charcoal text-white/75 hover:text-white"
                      }`}
                    >
                      {f === 1 ? "Ground" : `G+${f - 1}`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs text-white/75 mb-1.5">Construction Package</label>
              <div className="grid grid-cols-3 gap-2">
                {constructionPackages.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPkgId(p.id)}
                    className={`rounded-xl p-2.5 text-left border transition-colors ${
                      pkgId === p.id
                        ? "border-brass bg-brass/20 text-white"
                        : "border-white/15 bg-charcoal text-white/75 hover:border-white/30"
                    }`}
                  >
                    <span className="block text-xs font-bold">{p.name}</span>
                    <span className="block text-[11px] text-brass tabular-nums">
                      ₹{p.ratePerSqft}/sqft
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-charcoal border border-white/10 p-6 space-y-4">
            <div className="flex items-center justify-between text-xs text-white/65">
              <span>Est. Built-up Area</span>
              <span className="font-semibold text-white tabular-nums">
                {calc.totalBuiltUp.toLocaleString("en-IN")} sq.ft.
              </span>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-white/60">
                Estimated Base Budget ({selectedPkg.name})
              </p>
              <p className="font-display text-3xl sm:text-4xl font-bold text-brass mt-1 tabular-nums">
                {formatLakhs(calc.baseConstructionCost)}
              </p>
              <p className="text-xs text-white/60 mt-1 tabular-nums">
                {formatINR(calc.baseConstructionCost)} · Or 2D Vastu Design Only: {formatINR(calc.designOnlyFee)}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <Link
                href={`/cost-calculator?pkg=${pkgId}`}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-brass px-4 py-3 text-xs font-semibold text-white hover:bg-brass-dark transition-colors"
              >
                Full Itemized Calculator
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={getWhatsAppUrl(whatsappSummary)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 px-4 py-3 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
      {/* Left: Inputs Panel */}
      <div className="lg:col-span-7 rounded-2xl border border-line bg-surface p-6 sm:p-8 shadow-xs space-y-7">
        <div className="flex items-center gap-3 pb-4 border-b border-line">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brass-soft text-brass-dark">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-ink">Configure Your Home Specifications</h2>
            <p className="text-xs text-ink-muted">
              Adjust plot dimensions, floors, package tier, and site add-ons for a realistic estimate.
            </p>
          </div>
        </div>

        {/* City & Floors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="calc-city" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">
              Project City
            </label>
            <select
              id="calc-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-xl border border-line-strong bg-canvas px-4 py-2.5 text-sm font-medium text-ink focus:border-brass focus:outline-none"
            >
              <option value="Bhilai">Bhilai, Chhattisgarh</option>
              <option value="Durg">Durg, Chhattisgarh</option>
              <option value="Raipur">Raipur / Naya Raipur, CG</option>
              <option value="Kumhari / Charoda">Kumhari / Charoda</option>
              <option value="Other City (Design Estimate)">Other City (Reference Estimate)</option>
            </select>
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">
              Floors to Construct
            </span>
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFloors(f)}
                  className={`rounded-xl py-2.5 text-xs font-semibold border transition-colors ${
                    floors === f
                      ? "bg-charcoal border-charcoal text-white"
                      : "border-line-strong bg-canvas text-ink-secondary hover:border-brass"
                  }`}
                >
                  {f === 1 ? "G" : `G+${f - 1}`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Plot Area Slider + Manual Input */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label htmlFor="calc-plot-area" className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Plot Area (sq.ft.)
            </label>
            <div className="flex items-center gap-2">
              <input
                id="calc-plot-area"
                type="number"
                min={400}
                max={10000}
                step={50}
                value={plotArea}
                onChange={(e) => setPlotArea(Math.max(400, Number(e.target.value) || 400))}
                className="w-24 rounded-lg border border-line-strong bg-canvas px-2.5 py-1 text-right text-sm font-bold text-ink tabular-nums"
              />
              <span className="text-xs text-ink-muted">sq.ft.</span>
            </div>
          </div>
          <input
            type="range"
            min={500}
            max={5000}
            step={50}
            value={Math.min(5000, plotArea)}
            onChange={(e) => setPlotArea(Number(e.target.value))}
            className="arch-range w-full"
          />
          <div className="flex flex-wrap gap-2 pt-1">
            {[
              { label: "20×40 (800)", val: 800 },
              { label: "25×40 (1,000)", val: 1000 },
              { label: "30×40 (1,200)", val: 1200 },
              { label: "30×50 (1,500)", val: 1500 },
              { label: "40×60 (2,400)", val: 2400 },
            ].map((preset) => (
              <button
                key={preset.val}
                type="button"
                onClick={() => setPlotArea(preset.val)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium border transition-colors ${
                  plotArea === preset.val
                    ? "border-brass bg-brass-soft text-brass-dark"
                    : "border-line bg-canvas text-ink-muted hover:text-ink"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Ground Coverage */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold uppercase tracking-wider text-ink-muted">
              Built-Up Coverage per Floor (After Setbacks)
            </span>
            <span className="font-bold text-ink tabular-nums">
              {coveragePct}% ({calc.builtUpPerFloor.toLocaleString("en-IN")} sq.ft./floor)
            </span>
          </div>
          <input
            type="range"
            min={60}
            max={100}
            step={5}
            value={coveragePct}
            onChange={(e) => setCoveragePct(Number(e.target.value))}
            className="arch-range w-full"
          />
        </div>

        {/* Package Selector */}
        <div className="space-y-2.5">
          <span className="block text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Select Construction Package
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {constructionPackages.map((p) => {
              const active = pkgId === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPkgId(p.id)}
                  className={`rounded-xl border p-4 text-left transition-all ${
                    active
                      ? "border-brass bg-brass-soft/60 shadow-xs"
                      : "border-line bg-canvas hover:border-line-strong"
                  }`}
                >
                  <span className="block text-xs font-bold text-ink">{p.name}</span>
                  <span className="block font-display text-xl font-bold text-brass-dark mt-1 tabular-nums">
                    ₹{p.ratePerSqft}/sqft
                  </span>
                  <span className="block text-[11px] text-ink-muted mt-1 leading-snug">
                    {p.id === "civil"
                      ? "Structure + Plaster"
                      : p.id === "standard"
                      ? "Ready-to-Move Standard"
                      : "Luxury Finishes"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Site Add-ons */}
        <div className="space-y-4 pt-4 border-t border-line">
          <span className="block text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Optional External & Utility Works
          </span>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="font-medium text-ink-secondary">
                Boundary / Compound Wall Length (running ft)
              </span>
              <span className="font-bold text-ink tabular-nums">
                {compoundWallRft} rft ({formatINR(calc.compoundWallCost)})
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={250}
              step={10}
              value={compoundWallRft}
              onChange={(e) => setCompoundWallRft(Number(e.target.value))}
              className="arch-range w-full"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="flex items-start gap-2.5 rounded-xl border border-line bg-canvas p-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includeWaterTank}
                onChange={(e) => setIncludeWaterTank(e.target.checked)}
                className="mt-0.5 accent-brass"
              />
              <span className="text-xs">
                <strong className="block text-ink">Underground Sump</strong>
                <span className="text-ink-muted">~₹75,000 (5,000L)</span>
              </span>
            </label>

            <label className="flex items-start gap-2.5 rounded-xl border border-line bg-canvas p-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includeSepticTank}
                onChange={(e) => setIncludeSepticTank(e.target.checked)}
                className="mt-0.5 accent-brass"
              />
              <span className="text-xs">
                <strong className="block text-ink">Septic Tank</strong>
                <span className="text-ink-muted">~₹65,000 (Standard)</span>
              </span>
            </label>

            <label className="flex items-start gap-2.5 rounded-xl border border-line bg-canvas p-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includeElevationUpgrade}
                onChange={(e) => setIncludeElevationUpgrade(e.target.checked)}
                className="mt-0.5 accent-brass"
              />
              <span className="text-xs">
                <strong className="block text-ink">Designer Facade</strong>
                <span className="text-ink-muted">+₹65/sqft cladding</span>
              </span>
            </label>
          </div>
        </div>
      </div>

      {/* Right: Live Summary & Stage Schedule */}
      <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
        <div className="rounded-2xl bg-charcoal text-white p-6 sm:p-7 shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-brass">Estimated Project Total</p>
              <p className="font-display text-3xl sm:text-4xl font-bold text-white mt-1 tabular-nums">
                {formatINR(calc.grandTotal)}
              </p>
              <p className="text-xs text-white/65 mt-1 tabular-nums">
                Approx. {formatLakhs(calc.grandTotal)} · {calc.totalBuiltUp.toLocaleString("en-IN")} sq.ft. ({floorLabel})
              </p>
            </div>
          </div>

          <div className="space-y-2.5 text-sm tabular-nums">
            <div className="flex justify-between text-white/80">
              <span>{selectedPkg.name} ({calc.totalBuiltUp.toLocaleString("en-IN")} × ₹{selectedPkg.ratePerSqft})</span>
              <span className="font-semibold text-white">{formatINR(calc.baseConstructionCost)}</span>
            </div>
            {calc.extrasTotal > 0 && (
              <div className="flex justify-between text-white/80">
                <span>External & Utility Add-ons</span>
                <span className="font-semibold text-white">{formatINR(calc.extrasTotal)}</span>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t border-white/10 text-xs text-brass">
              <span>Only need 2D Vastu Floor Plan? (₹2/sqft)</span>
              <span className="font-bold">{formatINR(calc.designOnlyFee)}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <a
              href={getWhatsAppUrl(whatsappSummary)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-white hover:opacity-95 transition-opacity"
            >
              <MessageCircle className="h-4 w-4" />
              Send Estimate & Get Detailed BOQ on WhatsApp
            </a>
            <button
              type="button"
              onClick={() =>
                openQuoteModal({
                  service: "Turnkey Construction",
                  city,
                  plotSize: `${plotArea} sq.ft. (${floorLabel})`,
                  contextNote: `${selectedPkg.name} Estimate: ${formatLakhs(calc.grandTotal)}`,
                })
              }
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brass px-5 py-3 text-sm font-semibold text-white hover:bg-brass-dark transition-colors"
            >
              Book Free Site Visit & Exact Quote
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Milestone Stage Payment Schedule */}
        <div className="rounded-2xl border border-line bg-surface p-6 space-y-4">
          <h3 className="text-sm font-bold text-ink flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-forest" />
            Indicative Milestone Payment Schedule
          </h3>
          <div className="space-y-2.5">
            {calc.stages.map((s) => (
              <div key={s.label} className="flex items-center justify-between gap-3 text-xs">
                <span className="text-ink-secondary">{s.label}</span>
                <span className="font-semibold text-ink tabular-nums shrink-0">
                  {s.pct}% · {formatINR(s.amount)}
                </span>
              </div>
            ))}
          </div>
          <p className="flex items-start gap-2 text-[11px] text-ink-muted pt-3 border-t border-line">
            <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-brass" />
            <span>
              Indicative budgeting tool based on standard soil & structural conditions in Bhilai/Durg/Raipur. Exact BOQ is finalized after plot review and structural engineering.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
