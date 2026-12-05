"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { navLinks, siteConfig } from "@/data/siteConfig";
import { useQuoteModal } from "./QuoteModalContext";

export function Navbar() {
  const pathname = usePathname();
  const { openQuoteModal } = useQuoteModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-18">
        {/* Brand Monogram & Name */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group" aria-label="RSDC Buildcon Home">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-charcoal text-white font-display font-bold text-sm tracking-tight border border-charcoal group-hover:bg-brass transition-colors shrink-0">
            RS
          </span>
          <div className="leading-tight whitespace-nowrap">
            <span className="block font-display text-base font-bold text-ink tracking-tight">
              RSDC Buildcon
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-widest text-ink-muted">
              Architecture · Turnkey
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 whitespace-nowrap" aria-label="Primary Navigation">
          {navLinks.map((item) => {
            if (item.children) {
              const isServiceActive = pathname.startsWith("/services");
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setServicesOpen((v) => !v)}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 xl:px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                      isServiceActive ? "text-brass-dark font-semibold" : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5 shrink-0" />
                  </button>

                  {servicesOpen && (
                    <div className="absolute left-0 top-full pt-2 w-80 whitespace-normal">
                      <div className="rounded-xl border border-line bg-surface p-2 shadow-xl">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setServicesOpen(false)}
                            className="block rounded-lg px-3.5 py-2.5 hover:bg-canvas transition-colors"
                          >
                            <span className="block text-sm font-semibold text-ink">{sub.label}</span>
                            <span className="block text-xs text-ink-muted mt-0.5">{sub.desc}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-2.5 xl:px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "text-brass-dark font-semibold bg-brass-soft/60"
                    : "text-ink-secondary hover:text-ink hover:bg-canvas"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-3 shrink-0 whitespace-nowrap">
          <a
            href={siteConfig.contact.phoneHref}
            aria-label={`Call ${siteConfig.contact.phoneDisplay}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-secondary hover:text-ink tabular-nums whitespace-nowrap"
          >
            <Phone className="h-4 w-4 text-brass shrink-0" />
            <span className="hidden xl:inline">{siteConfig.contact.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={() => openQuoteModal()}
            id="header-quote-btn"
            className="rounded-xl bg-brass px-4 py-2.5 text-sm font-semibold text-white hover:bg-brass-dark transition-colors shadow-xs whitespace-nowrap"
          >
            Get Free Quote
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="rounded-lg bg-brass px-3 py-2 text-xs font-semibold text-white"
          >
            Free Quote
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="rounded-lg border border-line p-2 text-ink"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-line bg-surface px-4 py-4 space-y-2 shadow-lg">
          {navLinks.map((item) =>
            item.children ? (
              <div key={item.label} className="space-y-1 pb-2 border-b border-line">
                <p className="px-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Services
                </p>
                {item.children.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-2 py-2 text-sm font-medium text-ink hover:bg-canvas"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-2 py-2.5 text-sm font-medium text-ink hover:bg-canvas"
              >
                {item.label}
              </Link>
            )
          )}
          <div className="pt-2 border-t border-line flex items-center justify-between">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink tabular-nums"
            >
              <Phone className="h-4 w-4 text-brass" />
              {siteConfig.contact.phoneDisplay}
            </a>
            <Link
              href="/blogs"
              onClick={() => setMobileOpen(false)}
              className="text-xs font-semibold text-brass-dark"
            >
              Read Blogs →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
