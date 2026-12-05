"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calculator, MessageCircle, ArrowRight, CheckCircle2, Info, Printer } from "lucide-react";
import { constructionPackages, packageSpecificationMatrix } from "@/data/packages";
import { housePlans } from "@/data/housePlans";
import { projects } from "@/data/projects";
import { getWhatsAppUrl, siteConfig } from "@/data/siteConfig";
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

function estimateMonthlyEmi(totalCost: number, downPaymentPercent: number): number {
  const principal = totalCost * (1 - downPaymentPercent / 100);
  const monthlyRate = 8.5 / 100 / 12;
  const numberOfPayments = 20 * 12;
  const rateFactor = Math.pow(1 + monthlyRate, numberOfPayments);

  return Math.round((principal * monthlyRate * rateFactor) / (rateFactor - 1));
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
  const [cornerPlot, setCornerPlot] = useState(false);
  const [mainRoadAccess, setMainRoadAccess] = useState(false);
  const [demolitionRequired, setDemolitionRequired] = useState(false);
  const [downPaymentPct, setDownPaymentPct] = useState(20);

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

  const referencePlan = useMemo(() => {
    const targetFloor = floors === 1 ? "G" : `G+${floors - 1}`;
    const sameFloorPlans = housePlans.filter((plan) => plan.floors === targetFloor);
    const candidates = sameFloorPlans.length > 0 ? sameFloorPlans : housePlans;

    return candidates.reduce((closest, plan) =>
      Math.abs(plan.builtUpSqft - calc.totalBuiltUp) <
      Math.abs(closest.builtUpSqft - calc.totalBuiltUp)
        ? plan
        : closest
    );
  }, [calc.totalBuiltUp, floors]);

  const referenceProject = useMemo(() => {
    const completedProjects = projects.filter(
      (project) =>
        project.category === "completed-turnkey" &&
        project.status === "Completed" &&
        project.builtUpArea &&
        project.duration
    );
    const matchingPackageProjects = completedProjects.filter((project) =>
      project.packageTier?.toLowerCase().includes(pkgId)
    );
    const candidates =
      matchingPackageProjects.length > 0 ? matchingPackageProjects : completedProjects;

    if (candidates.length === 0) return undefined;

    return candidates.reduce((closest, project) => {
      const area = Number(project.builtUpArea?.replace(/[^\d]/g, "")) || 0;
      const closestArea = Number(closest.builtUpArea?.replace(/[^\d]/g, "")) || 0;
      return Math.abs(area - calc.totalBuiltUp) < Math.abs(closestArea - calc.totalBuiltUp)
        ? project
        : closest;
    });
  }, [calc.totalBuiltUp, pkgId]);

  const emi = useMemo(
    () => estimateMonthlyEmi(calc.grandTotal, downPaymentPct),
    [calc.grandTotal, downPaymentPct]
  );
  const warrantySpecification = packageSpecificationMatrix.find(
    (row) => row.category === "Warranty & Exclusions"
  )?.[pkgId];
  const homesDeliveredStat = siteConfig.stats.find((stat) => stat.label === "Turnkey Homes");

  const siteConditions = [
    cornerPlot ? "Corner plot" : "",
    mainRoadAccess ? "Main road access" : "",
    demolitionRequired ? "Demolition required" : "",
  ].filter(Boolean);

  const whatsappSummary = [
    `Hi RSDC Buildcon, I used your Construction Cost Calculator and would like a detailed BOQ:`,
    `• City: ${city}`,
    `• Plot Area: ${plotArea} sq.ft. (${coveragePct}% coverage)`,
    `• Floors: ${floorLabel}`,
    `• Total Built-up Area: ${calc.totalBuiltUp.toLocaleString("en-IN")} sq.ft.`,
    `• Package: ${selectedPkg.name} (₹${selectedPkg.ratePerSqft}/sqft)`,
    ...(mode === "full"
      ? [
          `• Compound Wall: ${compoundWallRft} running ft (${formatINR(calc.compoundWallCost)})`,
          `• Underground Sump: ${includeWaterTank ? "Included (~₹75,000)" : "Not selected"}`,
          `• Septic Tank: ${includeSepticTank ? "Included (~₹65,000)" : "Not selected"}`,
          `• Designer Facade: ${includeElevationUpgrade ? "Selected" : "Not selected"}`,
          `• Site Conditions: ${siteConditions.length > 0 ? siteConditions.join(", ") : "None indicated"} (review at site visit)`,
        ]
      : []),
    `• Estimated Total: ${formatINR(calc.grandTotal)} (${formatLakhs(calc.grandTotal)})`,
    `Please share the detailed BOQ and a consultation slot.`,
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

        <details className="rounded-xl border border-line bg-canvas">
          <summary className="cursor-pointer px-4 py-3 text-xs font-semibold text-brass-dark">
            View Included Brands &amp; Specs
          </summary>
          <div className="border-t border-line p-4">
            <p className="mb-3 text-xs text-ink-muted">
              Package materials, warranty terms, and exclusions are confirmed in the signed Project Agreement and BOQ.
            </p>
            <div className="overflow-x-auto">
              <table className="min-w-[760px] w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-line text-ink-muted">
                    <th className="w-40 py-2 pr-3 font-semibold">Specification</th>
                    {constructionPackages.map((pkg) => (
                      <th
                        key={pkg.id}
                        className={`px-3 py-2 font-semibold ${pkg.id === pkgId ? "text-brass-dark" : ""}`}
                      >
                        {pkg.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {packageSpecificationMatrix.map((row) => (
                    <tr key={row.category} className="align-top">
                      <th className="py-3 pr-3 font-semibold text-ink">{row.category}</th>
                      {constructionPackages.map((pkg) => (
                        <td
                          key={pkg.id}
                          className={`px-3 py-3 leading-relaxed text-ink-secondary ${
                            pkg.id === pkgId ? "bg-brass-soft/30" : ""
                          }`}
                        >
                          {row[pkg.id]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </details>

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

          <details className="rounded-xl border border-line bg-canvas">
            <summary className="cursor-pointer px-4 py-3 text-xs font-semibold text-ink">
              Advanced Plot Details (Optional)
            </summary>
            <div className="space-y-3 border-t border-line p-4">
              <p className="text-xs text-ink-muted">
                These conditions are sent with your estimate for review; they do not change the displayed total.
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <label className="flex items-center gap-2 text-xs text-ink-secondary">
                  <input
                    type="checkbox"
                    checked={cornerPlot}
                    onChange={(event) => setCornerPlot(event.target.checked)}
                    className="accent-brass"
                  />
                  Corner plot
                </label>
                <label className="flex items-center gap-2 text-xs text-ink-secondary">
                  <input
                    type="checkbox"
                    checked={mainRoadAccess}
                    onChange={(event) => setMainRoadAccess(event.target.checked)}
                    className="accent-brass"
                  />
                  Main road access
                </label>
                <label className="flex items-center gap-2 text-xs text-ink-secondary">
                  <input
                    type="checkbox"
                    checked={demolitionRequired}
                    onChange={(event) => setDemolitionRequired(event.target.checked)}
                    className="accent-brass"
                  />
                  Demolition required
                </label>
              </div>
            </div>
          </details>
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
              <div className="mt-4 flex flex-wrap gap-2">
                {["Itemized add-ons", "Milestone-linked payments", "Signed BOQ confirms scope"].map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-white/80"
                  >
                    <CheckCircle2 className="h-3 w-3 text-brass" />
                    {item}
                  </span>
                ))}
              </div>
              {warrantySpecification && (
                <p className="mt-3 text-[11px] leading-relaxed text-white/65">
                  <strong className="text-white/85">Package warranty &amp; exclusions:</strong>{" "}
                  {warrantySpecification}
                </p>
              )}
              <details className="mt-4 rounded-lg border border-white/10 bg-white/5 p-3">
                <summary className="cursor-pointer text-xs font-semibold text-white/90">
                  See an example room configuration
                </summary>
                <div className="mt-3 space-y-3 text-xs text-white/75">
                  <p>
                    Closest published layout: <strong className="text-white">{referencePlan.title}</strong>{" "}
                    · {referencePlan.builtUpSqft.toLocaleString("en-IN")} sq.ft.
                  </p>
                  {referencePlan.rooms.map((roomGroup) => (
                    <div key={roomGroup.floor}>
                      <p className="font-semibold text-brass">{roomGroup.floor}</p>
                      <p>{roomGroup.items.join(" · ")}</p>
                    </div>
                  ))}
                  <p className="text-[11px] text-white/55">
                    Reference only. Final rooms and dimensions depend on your plot, setbacks, and approved plan.
                  </p>
                </div>
              </details>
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
            <button
              type="button"
              onClick={() => window.print()}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white/85 hover:bg-white/10 transition-colors print:hidden"
            >
              <Printer className="h-4 w-4" />
              Print / Save Estimate as PDF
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

        <div className="rounded-2xl border border-line bg-surface p-6 space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brass-dark">
              Affordability Estimate
            </p>
            <h3 className="mt-1 text-base font-bold text-ink">Planning a Home Loan?</h3>
            <p className="mt-1 text-xs text-ink-muted">
              Illustrative estimate at 8.5% annual interest over 20 years.
            </p>
          </div>
          <div>
            <div className="mb-2 flex items-center justify-between text-xs">
              <label htmlFor="calc-down-payment" className="font-medium text-ink-secondary">
                Down payment
              </label>
              <span className="font-semibold tabular-nums text-ink">{downPaymentPct}%</span>
            </div>
            <input
              id="calc-down-payment"
              type="range"
              min={10}
              max={50}
              step={5}
              value={downPaymentPct}
              onChange={(event) => setDownPaymentPct(Number(event.target.value))}
              className="arch-range w-full"
            />
            <div className="mt-1 flex justify-between text-[11px] text-ink-muted tabular-nums">
              <span>Down payment: {formatINR(Math.round(calc.grandTotal * downPaymentPct / 100))}</span>
              <span>Loan: {formatINR(Math.round(calc.grandTotal * (1 - downPaymentPct / 100)))}</span>
            </div>
          </div>
          <div className="rounded-xl bg-canvas p-4">
            <p className="text-xs text-ink-muted">Estimated monthly EMI</p>
            <p className="mt-1 font-display text-3xl font-bold text-ink tabular-nums">
              {formatINR(emi)}<span className="ml-1 text-sm font-medium text-ink-muted">/ month</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              openQuoteModal({
                service: "Turnkey Construction",
                city,
                plotSize: `${plotArea} sq.ft. (${floorLabel})`,
                contextNote: `Home loan eligibility question. Estimate: ${formatINR(calc.grandTotal)}; down payment: ${downPaymentPct}%; illustrative EMI: ${formatINR(emi)}/month at 8.5% for 20 years.`,
              })
            }
            className="w-full rounded-xl border border-line-strong px-4 py-2.5 text-xs font-semibold text-ink hover:bg-canvas transition-colors"
          >
            Ask About Home Loan Eligibility
          </button>
          <p className="text-[11px] leading-relaxed text-ink-muted">
            Illustration only. Actual eligibility, interest rate, tenure, fees, and EMI are determined by the lender.
          </p>
        </div>

        {referenceProject && (
          <article className="overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="relative h-40 bg-charcoal">
              <Image
                src={referenceProject.actualPhoto || referenceProject.image}
                alt={referenceProject.title}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-3 p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-brass-dark">
                    Completed Project Reference
                  </p>
                  <h3 className="mt-1 text-sm font-bold text-ink">{referenceProject.location}</h3>
                </div>
                {homesDeliveredStat && (
                  <span className="rounded-full bg-brass-soft px-2.5 py-1 text-[10px] font-semibold text-brass-dark">
                    {homesDeliveredStat.value} {homesDeliveredStat.label}
                  </span>
                )}
              </div>
              <p className="text-xs text-ink-secondary">
                {referenceProject.builtUpArea} · {referenceProject.floors} · Completed in {referenceProject.duration}
              </p>
              {referenceProject.clientQuote && (
                <blockquote className="border-l-2 border-brass pl-3 text-xs leading-relaxed text-ink-secondary">
                  “{referenceProject.clientQuote.text}”
                  <cite className="mt-1 block not-italic text-[11px] font-semibold text-ink-muted">
                    {referenceProject.clientQuote.author}
                  </cite>
                </blockquote>
              )}
              <p className="text-[11px] text-ink-muted">
                Closest published example by package and built-up area; schedule and price vary by project.
              </p>
            </div>
          </article>
        )}
      </div>

      <section className="calculator-print-quote" aria-hidden="true">
        <header className="flex items-start justify-between gap-6 border-b-2 border-[#b88a44] pb-5">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#9e7334]">
              {siteConfig.legalName}
            </p>
            <h1 className="mt-2 text-2xl font-bold text-[#181a1f]">Construction Estimate</h1>
            <p className="mt-1 text-sm text-[#434954]">
              {siteConfig.tagline} · {siteConfig.contact.phoneDisplay} · {siteConfig.contact.email}
            </p>
          </div>
          <p className="text-sm font-semibold text-[#434954]">Indicative estimate</p>
        </header>

        <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
          <p><strong>Project city:</strong> {city}</p>
          <p><strong>Floors:</strong> {floorLabel}</p>
          <p><strong>Plot area:</strong> {plotArea.toLocaleString("en-IN")} sq.ft.</p>
          <p><strong>Built-up area:</strong> {calc.totalBuiltUp.toLocaleString("en-IN")} sq.ft.</p>
          <p><strong>Coverage per floor:</strong> {coveragePct}%</p>
          <p><strong>Construction package:</strong> {selectedPkg.name} (₹{selectedPkg.ratePerSqft}/sq.ft.)</p>
        </div>

        <div className="mt-6 flex items-end justify-between border-y border-[#e6e1d8] py-4">
          <div>
            <p className="text-sm font-semibold text-[#434954]">Estimated project total</p>
            <p className="mt-1 text-3xl font-bold text-[#181a1f]">{formatINR(calc.grandTotal)}</p>
          </div>
          <p className="text-sm text-[#434954]">Approx. {formatLakhs(calc.grandTotal)}</p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-8">
          <div>
            <h2 className="text-base font-bold text-[#181a1f]">Package specifications</h2>
            <dl className="mt-3 space-y-3 text-xs leading-relaxed">
              {packageSpecificationMatrix.map((row) => (
                <div key={row.category}>
                  <dt className="font-bold text-[#181a1f]">{row.category}</dt>
                  <dd className="text-[#434954]">{row[pkgId]}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-base font-bold text-[#181a1f]">Indicative milestone schedule</h2>
            <div className="mt-3 space-y-2 text-xs">
              {calc.stages.map((stage) => (
                <div key={stage.label} className="flex justify-between gap-3 border-b border-[#e6e1d8] pb-2">
                  <span>{stage.label}</span>
                  <span className="shrink-0 font-semibold">{stage.pct}% · {formatINR(stage.amount)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <footer className="mt-7 border-t border-[#e6e1d8] pt-4 text-xs leading-relaxed text-[#5c6370]">
          This estimate is for budgeting only and is not an offer or fixed-price contract. Final scope, material
          specifications, rates, exclusions, and schedule are subject to plot review, structural engineering, and
          the signed Project Agreement and BOQ. This document is generated locally by your browser; no contact or
          personal information is submitted.
        </footer>
      </section>
    </div>
  );
}
