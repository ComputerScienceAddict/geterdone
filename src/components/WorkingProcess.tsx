"use client";

import { PHONE } from "@/lib/constants";
import Link from "next/link";
import { Phone, FileCheck, Wrench } from "lucide-react";

const steps = [
  {
    title: "Reach out",
    desc: "Call or fill out the form. We'll find a time that works—same day or next day when possible.",
    Icon: Phone,
  },
  {
    title: "Get your quote",
    desc: "We assess the job and give you an upfront price. No surprises. You decide before we start.",
    Icon: FileCheck,
  },
  {
    title: "We get it done",
    desc: "We show up on time, do the work, and clean up. Pay when you're satisfied.",
    Icon: Wrench,
  },
];

export default function WorkingProcess() {
  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative">
        <div className="text-center mb-10 sm:mb-14 max-w-2xl mx-auto">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900">
            How it works
          </h2>
          <p className="mt-2 sm:mt-3 text-slate-600 text-sm sm:text-base">
            Three steps. No runaround.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-6 sm:gap-6">
            {steps.map((step, i) => {
              const Icon = step.Icon;
              return (
                <div key={i} className="relative flex flex-col items-center text-center sm:block sm:text-left">
                  {/* Step card */}
                  <div className="relative bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200/80 transition-all duration-300 h-full flex flex-col">
                    <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4">
                      <div className="flex justify-center sm:justify-start">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-primary-orange flex items-center justify-center text-white shadow-lg shadow-primary-orange/25">
                          <Icon className="w-6 h-6 sm:w-[26px] sm:h-[26px]" strokeWidth={2} />
                        </div>
                      </div>
                      <div className="flex-1">
                        <span className="text-xs font-semibold text-primary-orange uppercase tracking-wider">
                          Step {i + 1}
                        </span>
                        <h3 className="mt-1 text-lg font-bold text-slate-900">{step.title}</h3>
                        <p className="mt-2 text-slate-600 text-sm leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  </div>

                  {/* Connector arrow - desktop only */}
                  {i < steps.length - 1 && (
                    <div className="hidden sm:flex absolute top-1/2 -right-3 lg:-right-4 w-6 lg:w-8 justify-center z-10 -translate-y-1/2">
                      <svg className="w-full h-6 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 sm:mt-14 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
          <a
            href={`tel:${PHONE.replace(/-/g, "")}`}
            className="inline-flex items-center justify-center gap-2.5 bg-primary-orange hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl transition-colors min-h-[52px] touch-manipulation"
          >
            <Phone size={20} strokeWidth={2} />
            Call {PHONE}
          </a>
          <Link
            href="#contact"
            className="inline-flex items-center justify-center gap-2 font-semibold text-primary-blue hover:text-primary-orange transition-colors border-2 border-slate-300 hover:border-primary-orange px-8 py-4 rounded-xl min-h-[52px] touch-manipulation"
          >
            Get a quote
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
