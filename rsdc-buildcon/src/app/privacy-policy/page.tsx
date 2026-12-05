import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy governing inquiry forms, cost calculator estimates, and communications on rsdcbuildcon.com.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-canvas py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 rounded-2xl border border-line bg-surface p-8 sm:p-10 space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brass-dark">Legal</p>
          <h1 className="font-display text-3xl font-bold text-ink mt-1">Privacy Policy</h1>
          <p className="text-xs text-ink-muted mt-1">Effective Date: January 1, 2026</p>
        </div>
        <div className="space-y-4 text-sm text-ink-secondary leading-relaxed">
          <p>
            {siteConfig.legalName} respects your privacy. Information submitted via our consultation forms, quote modal, or WhatsApp estimator—such as your name, phone number, email address, city, and plot dimensions—is used solely to prepare architectural quotes, construction estimates, and schedule site consultations.
          </p>
          <p>
            We never sell, rent, or trade client contact information with third-party marketers. Client plot layouts, drawings, and project specifications are treated as confidential studio records.
          </p>
          <p>
            For data deletion or privacy questions, email{" "}
            <a href={siteConfig.contact.emailHref} className="font-semibold text-brass-dark underline">
              {siteConfig.contact.email}
            </a>{" "}
            or call {siteConfig.contact.phoneDisplay}.
          </p>
        </div>
      </div>
    </div>
  );
}
