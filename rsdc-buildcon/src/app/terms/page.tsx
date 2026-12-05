import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms of service, estimate disclaimers, and intellectual property notice for rsdcbuildcon.com.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="bg-canvas py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 rounded-2xl border border-line bg-surface p-8 sm:p-10 space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brass-dark">Legal</p>
          <h1 className="font-display text-3xl font-bold text-ink mt-1">Terms &amp; Conditions</h1>
          <p className="text-xs text-ink-muted mt-1">Effective Date: January 1, 2026</p>
        </div>
        <div className="space-y-4 text-sm text-ink-secondary leading-relaxed">
          <p>
            Per-square-foot construction package rates and interactive Cost Calculator totals published on {siteConfig.url} are indicative estimates for standard soil and plot conditions in Bhilai, Durg, and Raipur. Final binding rates, material schedules, and payment milestones are governed exclusively by the signed Project Agreement &amp; BOQ.
          </p>
          <p>
            All 2D floor plans, 3D elevation renders, working drawings, and case study photographs displayed on this website remain the intellectual property of {siteConfig.legalName} and may not be reproduced commercially without written authorization.
          </p>
          <p>
            Statutory municipal fees, electricity connection charges, borewell drilling, and optional external works are billed as outlined in the written project quotation.
          </p>
        </div>
      </div>
    </div>
  );
}
