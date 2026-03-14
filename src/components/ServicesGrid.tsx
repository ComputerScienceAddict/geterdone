"use client";

import { SERVICE_ITEMS } from "@/lib/constants";
import Link from "next/link";
import {
  Wrench,
  ThermometerSun,
  Droplets,
  Plug,
  Paintbrush,
  Hammer,
  Construction,
  PhoneCall,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  "General Repairs": Wrench,
  "HVAC Services": ThermometerSun,
  "Plumbing Services": Droplets,
  "Electrical Services": Plug,
  "Painting Services": Paintbrush,
  "Carpenter Services": Hammer,
  "Re-Construction": Construction,
  "Emergency Repairs": PhoneCall,
};

export default function ServicesGrid() {
  return (
    <section id="services" className="py-14 sm:py-20 lg:py-28 bg-slate-100">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-8 sm:mb-12">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900">
            Services We Offer
          </h2>
          <p className="mt-1.5 sm:mt-2 text-slate-600 max-w-2xl text-sm sm:text-base">
            Repair, maintenance, and installation for your home or business in McKinney.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {SERVICE_ITEMS.slice(0, 8).map((service) => {
            const Icon = iconMap[service.name] || Wrench;
            return (
              <Link
                href="#contact"
                key={service.name}
                className="block p-5 sm:p-6 rounded-xl border border-slate-200 bg-white hover:border-primary-orange/40 hover:bg-white transition-colors min-h-[140px] active:scale-[0.99] touch-manipulation"
              >
                <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 mb-4">
                  <Icon className="w-6 h-6" strokeWidth={1.75} />
                </div>
                <h3 className="font-bold text-slate-900">
                  {service.name}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {service.description}
                </p>
                <span className="inline-flex items-center gap-1 mt-4 text-primary-orange text-sm font-medium">
                  Get a quote
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
