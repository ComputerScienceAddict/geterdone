"use client";

import { PHONE } from "@/lib/constants";
import Link from "next/link";

const steps = [
  { num: "1", title: "Reach out", desc: "Call or use the form. We call back same day." },
  { num: "2", title: "Get a quote", desc: "Straight-up estimate. No surprises." },
  { num: "3", title: "We fix it", desc: "We show up, do the job, done." },
];

export default function WorkingProcess() {
  return (
    <section className="py-20 sm:py-28 bg-[#f5f0eb] border-t border-slate-200/80 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-orange/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="container mx-auto px-4 relative">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              How it works
            </h2>
            <p className="mt-3 text-xl sm:text-2xl font-semibold text-primary-blue">
              Call. Quote. Fixed. No runaround.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 sm:gap-4">
            {steps.map((step, i) => (
              <div key={step.num} className="relative">
                <div className="group relative bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-primary-orange/40 hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className="flex flex-col items-start">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-orange/10 text-primary-orange font-black text-lg tabular-nums group-hover:bg-primary-orange group-hover:text-white transition-colors">
                      {step.num}
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-slate-900">{step.title}</h3>
                    <p className="mt-2 text-slate-600 text-[15px] leading-relaxed">{step.desc}</p>
                  </div>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden sm:flex absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-8 h-8 items-center justify-center text-slate-300 pointer-events-none">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 sm:mt-14 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <a
              href={`tel:${PHONE.replace(/-/g, "")}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-primary-orange hover:bg-primary-orange/90 text-white font-bold px-8 py-4 rounded-xl transition-all hover:shadow-xl hover:shadow-primary-orange/30 hover:scale-[1.02] active:scale-[0.98] min-h-[48px]"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call {PHONE}
            </a>
            <Link
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-bold text-primary-blue hover:text-primary-orange transition-colors border-2 border-primary-blue/30 hover:border-primary-orange px-8 py-4 rounded-xl min-h-[48px]"
            >
              Get a quote
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
