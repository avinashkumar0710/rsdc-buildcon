import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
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

const pmcServices = [
  {
    name: "Approval / Permission",
    image: "/images/pmc-services/approvals.png",
    alt: "Architectural drawings prepared for building approvals",
    items: [
      "Get building permission",
      "Property tax payment",
      "Bore well / water connection",
      "Avail electricity connection",
    ],
  },
  {
    name: "Material Management",
    image: "/images/pmc-services/materials.png",
    alt: "Construction materials organized at a project site",
    items: [
      "Purchase material",
      "Deliver and receive materials at site",
      "Keep materials in a dedicated space",
    ],
  },
  {
    name: "Contractors Management",
    image: "/images/pmc-services/contractors.png",
    alt: "Project team reviewing construction progress and reports",
    items: [
      "Arrange skilled civil, electrical, plumbing, tiling, false-ceiling, and carpentry contractors",
      "Guide and supervise their work during construction",
    ],
  },
];

const pmcBenefits = [
  {
    name: "Complete Peace of Mind",
    desc: "We handle day-to-day site activities, coordinate with contractors, and ensure quality workmanship—so you do not have to stress over the details.",
  },
  {
    name: "Expert Monitoring",
    desc: "Our experienced team supervises each phase of construction, from excavation to finishing, ensuring work follows approved designs and standards.",
  },
  {
    name: "Time & Cost Efficiency",
    desc: "We monitor timelines and material usage to help avoid delays, rework, and wastage and keep the project within budget.",
  },
  {
    name: "Transparent Communication",
    desc: "Regular updates, site photos, and progress reports keep you informed, wherever you are.",
  },
  {
    name: "Owner’s Representative",
    desc: "We act on your behalf, making decisions in your best interest while ensuring your vision is brought to life.",
  },
];

const pmcApproach = [
  {
    name: "Initial Consultation",
    desc: "Understand your vision, needs, and budget to craft a customized plan.",
  },
  {
    name: "Design and Approval",
    desc: "Collaborate with you to finalize architectural and construction designs.",
  },
  {
    name: "Execution",
    desc: "Coordinate between architects, contractors, and suppliers.",
  },
  {
    name: "Monitoring and Updates",
    desc: "Provide timely updates and resolve issues promptly.",
  },
  {
    name: "Project Handover",
    desc: "Ensure the project is delivered on time, within budget, and to your satisfaction.",
  },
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

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <div className="space-y-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-brass">Project support, end to end</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink">Our Services</h2>
            <p className="text-sm sm:text-base leading-relaxed text-ink-secondary">
              We manage key aspects of your building project on your behalf—supporting quality, timely progress, and peace of mind.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {pmcServices.map((service) => (
              <article key={service.name} className="overflow-hidden rounded-2xl border border-line bg-surface">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                <div className="space-y-4 p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-ink">{service.name}</h3>
                  <ul className="space-y-2.5">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>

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

        <div className="space-y-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-brass">Built around your interests</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink">Why Choose PMC Service?</h2>
          </div>
          <div className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
            {pmcBenefits.map((benefit) => (
              <article key={benefit.name} className="border-t border-line py-5">
                <h3 className="text-base font-bold text-ink">{benefit.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{benefit.desc}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-brass">A clear path from plans to handover</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink">Our Approach</h2>
          </div>
          <ol className="relative space-y-0 border-l border-line pl-6 sm:pl-8">
            {pmcApproach.map((step, index) => (
              <li key={step.name} className="relative pb-7 last:pb-0">
                <span className="absolute -left-14 sm:-left-16 flex h-8 min-w-16 items-center justify-center rounded-full border border-brass/50 bg-canvas px-2 text-[10px] font-bold text-brass">
                  Step {index + 1}
                </span>
                <div className="pl-4">
                  <h3 className="text-base font-bold text-ink">{step.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="overflow-hidden rounded-2xl bg-charcoal px-6 py-10 text-white sm:px-10 sm:py-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brass">Let’s plan your next step</p>
              <h2 className="text-2xl font-bold sm:text-3xl">Get Started Today</h2>
              <p className="text-sm leading-relaxed text-white/75 sm:text-base">
                Whether you are building a home, office, or commercial space, RSDC Buildcon can manage your project professionally and efficiently. Contact us to discuss your plans and turn your vision into reality.
              </p>
            </div>
            <QuoteTriggerButton
              prefill={{ service: "Project Management (PMC)" }}
              className="inline-flex w-fit items-center gap-2 rounded-xl bg-brass px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brass-dark"
            >
              Discuss Your Project
              <ArrowRight className="h-4 w-4" />
            </QuoteTriggerButton>
          </div>
        </div>
      </section>
    </div>
  );
}
