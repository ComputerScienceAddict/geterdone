"use client";

import Link from "next/link";
import { PHONE } from "@/lib/constants";

export default function CallToAction() {
  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-primary-blue relative overflow-hidden bg-pattern-dots-subtle">
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 sm:px-6 text-center relative">
        <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-white mb-3 sm:mb-4">
          Need a repair? Let&apos;s talk.
        </h2>
        <p className="text-blue-100 mb-8 sm:mb-10 max-w-lg mx-auto text-sm sm:text-base">
          Call {PHONE} for a free quote, or use the form below.
        </p>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-6 max-w-sm sm:max-w-none mx-auto">
          <Link
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary-orange hover:bg-orange-500 text-white font-bold px-10 py-4 rounded-xl transition-colors min-h-[52px] touch-manipulation"
          >
            Get a free quote
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <a
            href={`tel:${PHONE.replace(/-/g, "")}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-white/50 hover:bg-white hover:text-primary-blue text-white font-bold px-10 py-4 rounded-xl transition-colors min-h-[52px] touch-manipulation"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Call {PHONE}
          </a>
        </div>
      </div>
    </section>
  );
}
