"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BowlLogo } from "@/components/BowlLogo";

const NAV_LINKS = [
  { href: "#menu", label: "Menu" },
  { href: "#story", label: "Our Story" },
  { href: "#visit", label: "Visit" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-cream/92 backdrop-blur-md border-b border-border-warm shadow-xs"
          : "bg-cream/75 backdrop-blur-xs border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-navy focus:outline-none"
          aria-label="The Big Bowl Home"
        >
          <BowlLogo
            className="h-9 w-9 transition-transform duration-300 group-hover:-rotate-6"
            bowlColor="#2E8555"
            strokeColor="#16293D"
            steamColor="#16293D"
          />
          <div className="leading-none">
            <span className="block font-display text-lg font-semibold tracking-tight text-navy sm:text-xl">
              The Big Bowl
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              Vietnamese Cuisine
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/80 transition-colors hover:text-navy"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-cream shadow-xs transition-all hover:bg-navy-soft hover:-translate-y-0.5 active:translate-y-0"
          >
            Get in Touch
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-white/80 text-navy md:hidden"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border-warm bg-cream px-5 py-5 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-navy transition-colors hover:bg-plaster-light"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-navy px-5 py-3 text-sm font-semibold text-cream"
            >
              Get in Touch
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
