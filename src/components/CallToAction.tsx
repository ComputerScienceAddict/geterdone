"use client";

import Link from "next/link";
import { PHONE } from "@/lib/constants";
import GradientText from "./GradientText";

export default function CallToAction() {
  return (
    <section className="py-20 sm:py-24 bg-primary-blue relative overflow-hidden bg-pattern-dots-subtle">
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 text-center relative">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
          Ready to{" "}
          <GradientText
            colors={["#f97316", "#fbbf24", "#f97316"]}
            animationSpeed={6}
            className="inline-block"
          >
            get it done?
          </GradientText>
        </h2>
        <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto">
          Call for a free quote or fill out the form below.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <Link
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary-orange hover:bg-orange-500 text-white font-bold px-10 py-4 rounded-xl transition-all hover:shadow-xl hover:shadow-primary-orange/40 hover:scale-[1.02] active:scale-[0.98]"
          >
            Get Free Quote
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <a
            href={`tel:${PHONE.replace(/-/g, "")}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-white/50 hover:bg-white hover:text-primary-blue text-white font-bold px-10 py-4 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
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
