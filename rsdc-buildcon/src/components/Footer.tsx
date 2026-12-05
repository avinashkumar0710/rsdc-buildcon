"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, FileText } from "lucide-react";
import { officeLocations, siteConfig, getWhatsAppUrl } from "@/data/siteConfig";
import { useQuoteModal } from "./QuoteModalContext";

function WhatsAppIcon({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.55 0 .22 5.33.22 11.88c0 2.1.55 4.16 1.6 5.97L.12 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.88-5.33 11.89-11.88a11.8 11.8 0 0 0-3.48-8.44ZM12.1 21.77h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.87 9.87 0 0 1-1.52-5.26c0-5.47 4.45-9.92 9.92-9.92a9.87 9.87 0 0 1 7.02 2.91 9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.93 9.92Zm5.44-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.64.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.1 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

const FOOTER_SOCIAL_LINKS = [
  {
    label: "WhatsApp",
    href: "https://wa.me/919098119556",
    icon: "whatsapp",
    external: true,
  },
  {
    label: "Facebook",
    href: "https://fb.me/rsdcbuildcon",
    icon: "facebook",
    external: true,
  },
  {
    label: "Email",
    href: "mailto:rsdcbuildcon@zohomail.in",
    icon: "email",
    external: false,
  },
  {
    label: "Mappls",
    href: "https://www.mappls.com/qlg0y6",
    icon: "mappls",
    external: true,
  },
  {
    label: "Instagram",
    href: "https://instagram.com/rsdcbuildcon/",
    icon: "instagram",
    external: true,
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@RSDC_Bhilai",
    icon: "youtube",
    external: true,
  },
] as const;

type FooterSocialIconName = (typeof FOOTER_SOCIAL_LINKS)[number]["icon"];

function FooterSocialIcon({ name }: { name: FooterSocialIconName }) {
  const className = "h-5 w-5";

  switch (name) {
    case "whatsapp":
      return <WhatsAppIcon className={className} />;
    case "facebook":
      return (
        <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
          <path d="M13.36 21v-8.2h2.75l.41-3.2h-3.16V7.56c0-.93.26-1.56 1.59-1.56h1.69V3.14C16.34 3.05 15.28 3 14.05 3c-2.58 0-4.35 1.57-4.35 4.45V9.6H6.77v3.2h2.93V21h3.66Z" />
        </svg>
      );
    case "email":
      return <Mail aria-hidden="true" className={className} />;
    case "mappls":
      return <MapPin aria-hidden="true" className={className} />;
    case "instagram":
      return (
        <svg
          aria-hidden="true"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5.1" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.7" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg
          aria-hidden="true"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <rect x="2.5" y="5.25" width="19" height="13.5" rx="4" />
          <path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

export function Footer() {
  return (
    <footer className="bg-charcoal text-white/85 border-t border-white/10 pb-20 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Credentials */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brass text-white font-display font-bold text-sm">
                RS
              </span>
              <div>
                <p className="font-display text-base font-bold text-white">RSDC Buildcon</p>
                <p className="text-[11px] uppercase tracking-widest text-white/55">
                  Building Trust Since {siteConfig.foundedYear}
                </p>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              End-to-end architectural design, Vastu house planning, luxury interiors, and transparent turnkey home construction across Bhilai, Durg, Raipur, and online pan-India.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={siteConfig.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white/80 hover:border-brass hover:text-white transition-colors"
              >
                YouTube
              </a>
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white/80 hover:border-brass hover:text-white transition-colors"
              >
                Instagram
              </a>
              <a
                href={siteConfig.socials.googleReviews}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white/80 hover:border-brass hover:text-white transition-colors"
              >
                Google Reviews
              </a>
            </div>
          </div>

          {/* Column 2: Services & Tools */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-brass mb-4">
              Services & Tools
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link href="/services/architecture" className="hover:text-white transition-colors">Architectural Design (Pan-India)</Link></li>
              <li><Link href="/services/construction" className="hover:text-white transition-colors">Turnkey Home Construction</Link></li>
              <li><Link href="/services/interior" className="hover:text-white transition-colors">Turnkey Interior Design</Link></li>
              <li><Link href="/services/project-management" className="hover:text-white transition-colors">Project Management (PMC)</Link></li>
              <li><Link href="/packages" className="hover:text-white transition-colors">Construction Packages (₹900–₹1,700)</Link></li>
              <li><Link href="/cost-calculator" className="hover:text-white transition-colors">Construction Cost Calculator</Link></li>
              <li><Link href="/house-plans" className="hover:text-white transition-colors">Vastu House Plan Catalog</Link></li>
              <li><Link href="/blogs" className="hover:text-white transition-colors">Home-Building Guides & Blog</Link></li>
            </ul>
          </div>

          {/* Column 3: Service Locations */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-brass mb-4">
              Service Locations
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {officeLocations.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="hover:text-white transition-colors flex items-center justify-between"
                  >
                    <span>{loc.city}, {loc.state}</span>
                    <span className="text-[11px] text-white/45">{loc.role}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-brass mb-4">
              Headquarters & Contact
            </h3>
            <div className="space-y-3 text-sm text-white/75">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brass shrink-0 mt-1" />
                <span>{siteConfig.contact.hqAddress}</span>
              </p>
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-2.5 hover:text-white tabular-nums"
              >
                <Phone className="h-4 w-4 text-brass shrink-0" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={siteConfig.contact.emailHref}
                className="flex items-center gap-2.5 hover:text-white"
              >
                <Mail className="h-4 w-4 text-brass shrink-0" />
                <span>{siteConfig.contact.email}</span>
              </a>
              <p className="text-xs text-white/50 pt-1">{siteConfig.contact.hours}</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright, Social & Legal */}
        <div className="mt-12 pt-6 border-t border-white/10 grid grid-cols-1 gap-5 text-xs text-white/55 sm:grid-cols-2 sm:items-center xl:grid-cols-[1fr_auto_auto]">
          <p className="text-center sm:text-left">© 2026 {siteConfig.legalName} All rights reserved.</p>
          <nav aria-label="Social media links" className="flex items-center justify-center gap-2 sm:justify-end xl:justify-center">
            {FOOTER_SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.external ? "_blank" : undefined}
                rel={social.external ? "noopener noreferrer" : undefined}
                aria-label={social.label}
                title={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-colors hover:border-brass hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
              >
                <FooterSocialIcon name={social.icon} />
              </a>
            ))}
          </nav>
          <nav aria-label="Legal links" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:col-span-2 xl:col-span-1 xl:justify-end">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              About Studio
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloatingButton() {
  return (
    <a
      href={getWhatsAppUrl("Hi RSDC Buildcon, I would like to discuss my project.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with RSDC Buildcon on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-6 right-5 z-30 hidden h-14 w-14 items-center justify-center rounded-full bg-forest text-white shadow-lg transition-transform hover:scale-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest lg:flex"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}

export function MobileActionBar() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <div className="fixed bottom-0 inset-x-0 z-30 lg:hidden border-t border-line bg-surface/98 backdrop-blur-md px-3 py-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        <a
          href={siteConfig.contact.phoneHref}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-line-strong py-2.5 text-xs font-semibold text-ink"
        >
          <Phone className="h-3.5 w-3.5 text-brass" />
          Call Now
        </a>
        <a
          href={getWhatsAppUrl("Hi RSDC Buildcon, I would like to discuss my house design / construction project.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-xl bg-forest py-2.5 text-xs font-semibold text-white"
        >
          <WhatsAppIcon className="h-3.5 w-3.5" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => openQuoteModal()}
          className="flex items-center justify-center gap-1.5 rounded-xl bg-brass py-2.5 text-xs font-semibold text-white"
        >
          <FileText className="h-3.5 w-3.5" />
          Free Quote
        </button>
      </div>
    </div>
  );
}
