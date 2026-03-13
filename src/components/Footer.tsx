"use client";

import Link from "next/link";
import Image from "next/image";
import { PHONE, EMAIL, LOCATION, SERVICES } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/#about", label: "About" },
    { href: "/#services", label: "Services" },
    { href: "/membership", label: "Pricing" },
    { href: "/#contact", label: "Contact" },
  ];

  return (
    <footer className="bg-slate-900 text-white relative overflow-hidden bg-pattern-dots-subtle">
      {/* Orange accent strip */}
      <div className="h-1.5 bg-gradient-to-r from-primary-orange via-primary-orange/90 to-primary-orange/70" />

      <div className="container mx-auto px-4 sm:px-6">
        <div className="py-12 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 lg:gap-10 items-start">
            {/* Brand & contact - hero block */}
            <div className="lg:col-span-5">
              <Link
                href="/"
                className="inline-block mb-6"
                aria-label="Get Er Done Handyman - Home"
              >
                <Image
                  src="/logo.png"
                  alt="Get Er Done Handyman"
                  width={220}
                  height={66}
                  className="h-20 w-auto object-contain hover:opacity-90 transition-opacity"
                  priority={false}
                />
              </Link>
              <p className="text-slate-400 text-[16px] leading-relaxed mb-10 max-w-sm">
                Handyman and HVAC in McKinney. We show up, get it done, and keep it simple.
              </p>

              <div className="mb-10">
                <p className="text-slate-400 text-sm mb-2">Ready to get it done?</p>
                <a
                  href={`tel:${PHONE.replace(/-/g, "")}`}
                  className="text-2xl font-bold text-white hover:text-primary-orange transition-colors"
                >
                  {PHONE}
                </a>
              </div>

              <div className="space-y-2 text-[15px]">
                <a
                  href={`mailto:${EMAIL}`}
                  className="block text-slate-400 hover:text-primary-orange transition-colors break-all"
                >
                  {EMAIL}
                </a>
                <span className="block text-slate-400">{LOCATION}</span>
              </div>
            </div>

            {/* Links */}
            <div className="lg:col-span-7 flex flex-wrap gap-x-12 sm:gap-x-16 gap-y-8 sm:gap-y-10">
              <div>
                <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
                  Navigation
                </h4>
                <ul className="space-y-3">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-slate-400 hover:text-primary-orange transition-colors text-[15px]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
                  Services
                </h4>
                <ul className="space-y-3">
                  {SERVICES.slice(0, 6).map((service) => (
                    <li key={service.slug}>
                      <Link
                        href="/#services"
                        className="text-slate-400 hover:text-primary-orange transition-colors text-[15px]"
                      >
                        {service.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="py-6 border-t border-slate-800">
          <p className="text-slate-500 text-sm">
            &copy; {currentYear} Get Er Done Handyman & HVAC
          </p>
        </div>
      </div>
    </footer>
  );
}
