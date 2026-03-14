"use client";

import Link from "next/link";
import Image from "next/image";
import { PHONE, EMAIL, LOCATION } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const aboutLinks = [
    { href: "/#about", label: "About" },
    { href: "/#services", label: "Services" },
    { href: "/#projects", label: "Projects" },
    { href: "/membership", label: "Pricing" },
  ];

  const usefulLinks = [
    { href: "/#contact", label: "Contact" },
    { href: "/#testimonials", label: "Testimonials" },
    { href: "/#faq", label: "FAQ" },
  ];

  return (
    <footer className="bg-primary-blue text-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Logo & contact */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6" aria-label="Get Er Done Handyman - Home">
              <Image
                src="/logo.png"
                alt="Get Er Done Handyman"
                width={180}
                height={54}
                className="h-14 sm:h-16 w-auto object-contain"
                priority={false}
              />
            </Link>
            <div className="space-y-4 text-slate-300 text-sm">
              <a href={`tel:${PHONE.replace(/-/g, "")}`} className="flex items-center gap-3 hover:text-white transition-colors">
                <span className="text-primary-orange">Call Us</span> {PHONE}
              </a>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 hover:text-white transition-colors break-all">
                <span className="text-primary-orange">Email Us</span> {EMAIL}
              </a>
              <p className="flex items-start gap-3">
                <span className="text-primary-orange shrink-0">Address</span> {LOCATION}
              </p>
            </div>
          </div>

          {/* About Company */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">About Company</h4>
            <ul className="space-y-3">
              {aboutLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-slate-400 hover:text-primary-orange transition-colors text-sm py-2 block touch-manipulation">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Links</h4>
            <ul className="space-y-3">
              {usefulLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-slate-400 hover:text-primary-orange transition-colors text-sm py-2 block touch-manipulation">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 pt-8 border-t border-white/10">
          <Link
            href="#contact"
            className="inline-flex items-center justify-center gap-2 bg-primary-orange hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors min-h-[48px] touch-manipulation"
          >
            Get a quote
          </Link>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {currentYear} Get Er Done Handyman. All rights reserved.
          </p>
          <div className="flex gap-6 text-slate-500 text-sm">
            <Link href="#" className="hover:text-primary-orange transition-colors">Sitemap</Link>
            <Link href="#" className="hover:text-primary-orange transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary-orange transition-colors">Terms of use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
