"use client";

import { SERVICE_ITEMS } from "@/lib/constants";
import Link from "next/link";

export default function ServicesGrid() {
  return (
    <section id="services" className="py-16 sm:py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            What we do
          </h2>
          <p className="mt-3 text-lg text-slate-600 max-w-2xl">
            Quick fixes or full renovations—if it’s broke, we fix it.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {SERVICE_ITEMS.slice(0, 8).map((service, i) => (
            <Link
              href="#contact"
              key={service.name}
              className="group block p-5 sm:p-6 rounded-2xl border border-slate-200/80 bg-white hover:border-primary-orange/50 hover:shadow-lg hover:shadow-primary-orange/5 hover:-translate-y-1 transition-all duration-300 min-h-[120px] active:bg-slate-50"
            >
              <span className="text-xs font-bold text-primary-orange/60 group-hover:text-primary-orange transition-colors">
                0{i + 1}
              </span>
              <h3 className="font-bold text-slate-900 group-hover:text-primary-blue transition-colors mt-2">
                {service.name}
              </h3>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                {service.description}
              </p>
              <span className="inline-block mt-4 text-primary-orange text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                Get quote →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
