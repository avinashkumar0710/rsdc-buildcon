"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, FileText } from "lucide-react";
import { officeLocations, siteConfig, getWhatsAppUrl } from "@/data/siteConfig";
import { useQuoteModal } from "./QuoteModalContext";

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

        {/* Bottom Copyright & Legal */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>© 2026 {siteConfig.legalName} All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              About Studio
            </Link>
          </div>
        </div>
      </div>
    </footer>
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
          <MessageCircle className="h-3.5 w-3.5" />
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
