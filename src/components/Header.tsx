"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { PHONE } from "@/lib/constants";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/membership", label: "Pricing" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md border-b-2 border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-4 shrink-0 group">
            <Image
              src="/logo.png"
              alt="Get Er Done Handyman Service"
              width={160}
              height={48}
              className="h-11 sm:h-12 w-auto object-contain"
              priority
            />
            <div className="hidden sm:block border-l-2 border-primary-orange pl-4">
              <span className="block font-extrabold text-slate-900 text-lg tracking-tight leading-tight group-hover:text-primary-orange transition-colors">
                Get Er Done
              </span>
              <span className="block text-primary-blue font-semibold text-xs uppercase tracking-wider">
                Handyman & HVAC
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-slate-900 hover:text-primary-blue transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a
              href={`tel:${PHONE.replace(/-/g, "")}`}
              className="text-sm font-semibold text-slate-900 hover:text-primary-blue transition-colors"
            >
              {PHONE}
            </a>
            <Link
              href="/#contact"
              className="bg-primary-orange hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2.5 rounded-lg"
            >
              Get Quote
            </Link>
          </div>

          <button
            className="md:hidden p-2 text-slate-900"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-100 space-y-0">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-3.5 px-1 text-slate-700 font-medium text-base active:bg-slate-50 -mx-1 rounded-lg min-h-[44px] flex items-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a href={`tel:${PHONE.replace(/-/g, "")}`} className="block py-3.5 px-1 text-primary-blue font-semibold min-h-[44px] flex items-center">
              {PHONE}
            </a>
            <Link
              href="/#contact"
              className="block mt-2 py-4 bg-primary-orange text-white font-semibold rounded-xl text-center min-h-[48px] flex items-center justify-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Quote
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
