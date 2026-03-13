"use client";

import { PHONE } from "@/lib/constants";
import Link from "next/link";
import GradientText from "./GradientText";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center overflow-hidden bg-white">
      {/* Bold accent strip */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 sm:w-2 bg-primary-orange" />
      {/* Subtle diagonal pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_45%,rgba(249,115,22,0.03)_50%,transparent_55%)] bg-[length:60px_60px] pointer-events-none" />
      {/* Light warmth on left */}
      <div className="absolute left-0 top-0 bottom-0 w-1/2 bg-gradient-to-r from-orange-50/50 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 py-16 sm:py-24 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="pl-5 sm:pl-8 border-l-4 border-primary-orange">
            <div className="inline-block bg-primary-orange text-white font-bold text-xs sm:text-sm uppercase tracking-widest px-3 sm:px-4 py-1 sm:py-1.5 rounded-full mb-4 sm:mb-6">
              McKinney, Texas
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-extrabold leading-[1.15] text-slate-900 mb-4 sm:mb-6 tracking-tight">
              Repairs & HVAC,{" "}
              <GradientText
                colors={["#ea580c", "#f97316", "#fbbf24", "#f97316"]}
                animationSpeed={5}
                className="inline-block"
              >
                Done Right
              </GradientText>
            </h1>
            <p className="text-base sm:text-xl text-slate-600 max-w-lg leading-relaxed mb-8 sm:mb-10 font-medium">
              Licensed handyman and HVAC service. Upfront pricing, quality work, no hassle.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              <Link
                href="#contact"
                className="w-full sm:w-auto text-center bg-primary-orange hover:bg-orange-600 text-white font-bold px-8 sm:px-10 py-3.5 sm:py-4 rounded-xl text-base sm:text-lg transition-all hover:scale-[1.02] active:scale-[0.98] hover:shadow-lg hover:shadow-orange-500/30 min-h-[48px] flex items-center justify-center"
              >
                Get a Quote
              </Link>
              <a
                href={`tel:${PHONE.replace(/-/g, "")}`}
                className="w-full sm:w-auto text-center border-2 border-primary-blue text-primary-blue hover:bg-primary-blue hover:text-white font-bold px-8 sm:px-10 py-3.5 sm:py-4 rounded-xl text-base sm:text-lg transition-all min-h-[48px] flex items-center justify-center"
              >
                {PHONE}
              </a>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="bg-white rounded-2xl p-8 ring-2 ring-slate-100">
              <img
                src="/logo.png"
                alt="Get Er Done Handyman Service"
                className="w-full max-w-md mx-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
