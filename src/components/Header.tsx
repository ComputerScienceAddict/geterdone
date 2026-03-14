"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { PHONE } from "@/lib/constants";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/membership", label: "Pricing" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `/#services${searchQuery ? `?q=${encodeURIComponent(searchQuery)}` : ""}`;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      {/* Main header */}
        <div className={`transition-all ${scrolled ? "py-2" : "py-2.5 sm:py-3"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            <Link href="/" className="flex items-center gap-2 sm:gap-3 shrink-0 group min-h-[44px]">
              <Image
                src="/logo.png"
                alt="Get Er Done Handyman Service"
                width={160}
                height={48}
                className="h-9 sm:h-11 md:h-12 w-auto object-contain"
                priority
              />
              <div className="hidden lg:block border-l-2 border-primary-orange pl-4">
                <span className="block font-extrabold text-slate-900 text-lg tracking-tight leading-tight group-hover:text-primary-orange transition-colors">
                  Get Er Done
                </span>
                <span className="block text-primary-blue font-semibold text-xs uppercase tracking-wider">
                  Handyman & HVAC
                </span>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2.5 text-sm font-semibold text-slate-900 hover:text-primary-orange hover:bg-primary-orange/5 rounded-lg transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-4 shrink-0">
              <a
                href={`tel:${PHONE.replace(/-/g, "")}`}
                className="flex items-center gap-2 border-l-2 border-slate-200 pl-4 hover:border-primary-orange transition-colors"
              >
                <svg className="w-4 h-4 text-slate-500 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <div>
                  <span className="block text-xs text-slate-500">Call us</span>
                  <span className="font-bold text-slate-900">{PHONE}</span>
                </div>
              </a>
              <Link
                href="/#contact"
                className="bg-primary-orange hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors whitespace-nowrap"
              >
                Request Services
              </Link>
            </div>

            <button
              className="md:hidden p-3 -m-1 text-slate-900 touch-manipulation min-h-[44px] min-w-[44px] flex items-center justify-center"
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
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 pb-6 border-t border-slate-100 bg-white px-4 space-y-0 max-h-[calc(100vh-4rem)] overflow-y-auto">
            <form onSubmit={handleSearch} className="mb-4 flex gap-2">
              <input
                type="search"
                placeholder="Find service..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 min-h-[44px] px-4 py-3 text-base border border-slate-200 rounded-xl"
              />
              <button type="submit" className="min-h-[44px] px-5 py-3 bg-primary-orange text-white rounded-xl font-medium touch-manipulation">
                Search
              </button>
            </form>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-4 px-3 text-slate-700 font-medium text-base hover:bg-slate-50 rounded-xl min-h-[48px] flex items-center -mx-1"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a href={`tel:${PHONE.replace(/-/g, "")}`} className="block py-4 px-3 text-primary-blue font-semibold min-h-[48px] flex items-center -mx-1 rounded-xl hover:bg-slate-50">
              {PHONE}
            </a>
            <Link
              href="/#contact"
              className="block mt-3 py-4 bg-primary-orange text-white font-semibold rounded-xl text-center min-h-[52px] flex items-center justify-center touch-manipulation"
              onClick={() => setMobileMenuOpen(false)}
            >
              Request Services
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
