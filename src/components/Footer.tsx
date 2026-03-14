"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { PHONE, EMAIL, LOCATION } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) window.location.href = `mailto:${EMAIL}?subject=Newsletter signup&body=Subscribe: ${email}`;
  };

  const aboutLinks = [
    { href: "/#about", label: "About Us" },
    { href: "/#about", label: "Company History" },
    { href: "/#services", label: "Our Team" },
    { href: "/#projects", label: "Our Projects" },
    { href: "/#contact", label: "Work Process" },
    { href: "/membership", label: "Pricing Plan" },
  ];

  const usefulLinks = [
    { href: "/#contact", label: "Contact Us" },
    { href: "/#about", label: "Our Team" },
    { href: "/membership", label: "Cost Calculator" },
    { href: "/#testimonials", label: "Testimonials" },
    { href: "/membership", label: "Pricing Plan" },
    { href: "/#contact", label: "Faq" },
  ];

  const additionalLinks = [
    { href: "/#", label: "Latest News" },
    { href: "/#services", label: "Our Services" },
    { href: "/#services", label: "General Repairs" },
    { href: "/#projects", label: "Our Projects" },
    { href: "/#about", label: "Work Process" },
  ];

  return (
    <footer className="bg-primary-blue text-white relative overflow-hidden">
      {/* Subscribe bar */}
      <div className="py-10 sm:py-12 border-b border-white/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-xl sm:text-2xl font-bold mb-6">
            Subscribe for Get Er Done Handyman alerts, news & insights.
          </h2>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 min-h-[48px] px-4 py-3.5 rounded-lg border border-white/20 bg-white/10 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-primary-orange text-base"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-primary-orange hover:bg-primary-orange/90 text-white font-bold px-6 py-3.5 rounded-lg transition-all"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </button>
          </form>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Logo & contact */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6" aria-label="Get Er Done Handyman - Home">
              <Image
                src="/logo.png"
                alt="Get Er Done Handyman"
                width={180}
                height={54}
                className="h-16 w-auto object-contain brightness-0 invert opacity-95 hover:opacity-100"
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
                  <Link href={link.href} className="text-slate-400 hover:text-primary-orange transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Information */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Useful Information</h4>
            <ul className="space-y-3">
              {usefulLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-slate-400 hover:text-primary-orange transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Additional Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Additional Links</h4>
            <ul className="space-y-3">
              {additionalLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-slate-400 hover:text-primary-orange transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA strip */}
        <div className="mt-12 pt-10 border-t border-white/10">
          <p className="text-slate-300 text-sm mb-4">
            Get Free Estimate. Our online scheduling and payment system is safe
          </p>
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 bg-primary-orange hover:bg-primary-orange/90 text-white font-bold px-6 py-3 rounded-xl transition-all"
          >
            REQUEST WITH ONLINE FORM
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
