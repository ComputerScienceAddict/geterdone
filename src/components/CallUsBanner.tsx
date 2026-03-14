"use client";

import { PHONE } from "@/lib/constants";

export default function CallUsBanner() {
  return (
    <section className="py-6 sm:py-10 bg-primary-orange">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center">
          <p className="text-white/90 text-sm sm:text-base font-medium">
            Any questions about our service?
          </p>
          <span className="text-white font-semibold hidden sm:inline">Call Us:</span>
          <a
            href={`tel:${PHONE.replace(/-/g, "")}`}
            className="text-xl sm:text-2xl lg:text-3xl font-black text-white hover:text-slate-100 transition-colors py-2 touch-manipulation"
          >
            {PHONE}
          </a>
        </div>
      </div>
    </section>
  );
}
