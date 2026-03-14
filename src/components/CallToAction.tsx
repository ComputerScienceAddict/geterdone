"use client";

import Link from "next/link";
import { PHONE } from "@/lib/constants";

export default function CallToAction() {
  return (
    <section className="py-12 sm:py-16 bg-primary-blue">
      <div className="container mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-lg sm:text-xl font-bold text-white mb-2">
          Ready when you are
        </h2>
        <p className="text-blue-100 text-sm mb-6">
          {PHONE} · or use the form below
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={`tel:${PHONE.replace(/-/g, "")}`}
            className="inline-flex items-center justify-center gap-2 bg-white text-primary-blue font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors min-h-[48px]"
          >
            Call now
          </a>
          <Link
            href="#contact"
            className="inline-flex items-center justify-center gap-2 text-white font-semibold border border-white/60 hover:bg-white/10 px-6 py-3 rounded-lg transition-colors min-h-[48px]"
          >
            Get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
