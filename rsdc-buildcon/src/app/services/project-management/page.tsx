import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { QuoteTriggerButton } from "@/components/QuoteHelpers";

export const metadata: Metadata = {
  title: "Construction Project Management Consultancy (PMC) in Bhilai & Raipur",
  description:
    "Protect your construction budget with RSDC Buildcon's PMC services: Nagar Nigam & T&CP building permissions, BOQ & material procurement audits, and independent contractor supervision.",
  alternates: { canonical: "/services/project-management" },
};

const pmcPillars = [
  { name: "Building Permissions & Statutory Approvals", desc: "Submission drawings and technical coordination for Nagar Nigam and T&CP building sanctions." },
  { name: "Itemized BOQ & Contractor Tenders", desc: "Prepare clear Bills of Quantities so you compare contractor bids apples-to-apples with zero hidden extras." },
  { name: "Material Procurement & Rate Audits", desc: "Technical verification of cement batches, steel weights, aggregate grade, and dealer invoice audits." },
  { name: "Scheduled Site Quality Inspections", desc: "Mandatory engineer sign-off at excavation, footing steel, column plumb, slab shuttering, and waterproofing." },
  { name: "Contractor Bill Certification", desc: "On-site measurement checks before you release any running payment to labor or finishing contractors." },
  { name: "Schedule & Budget Variance Control", desc: "Weekly progress tracking keeping independent builds aligned with target handover dates." },
];

export default function ProjectManagementServicePage() {
  return (
    <div className="bg-canvas pb-20">
      <div className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-xs text-ink-muted">
          <Link href="/" className="hover:text-ink">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-ink">Services</Link>
          <span>/</span>
          <span className="text-ink font-semibold">Project Management (PMC)</span>
        </div>
      </div>

      <section className="bg-charcoal text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-brass">
              Independent Technical Oversight · PMC
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
              Project Management Consultancy (PMC)
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
              Hiring your own labor contractor or executing a commercial project? Put an experienced architectural &amp; civil engineering team on your side to prevent billing leakage, poor curing, and delays.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <QuoteTriggerButton
                prefill={{ service: "Project Management (PMC)" }}
                className="inline-flex items-center gap-2 rounded-xl bg-brass px-6 py-3 text-sm font-semibold text-white hover:bg-brass-dark"
              >
                Schedule PMC Consultation
                <ArrowRight className="h-4 w-4" />
              </QuoteTriggerButton>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Contact Our Studio
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 aspect-[4/3] shadow-xl">
              <img src="/images/ongoing-rcc-site.jpg" alt="Supervised RCC residential construction site" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-ink">6 Core PMC Services</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {pmcPillars.map((item) => (
              <div key={item.name} className="rounded-2xl border border-line bg-surface p-6 space-y-2">
                <h3 className="text-base font-bold text-ink flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-1" />
                  <span>{item.name}</span>
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
