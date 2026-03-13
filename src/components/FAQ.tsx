"use client";

import { useState } from "react";
import { PHONE } from "@/lib/constants";

const faqs = [
  {
    q: "How do I schedule an appointment?",
    a: "Give us a call at 469-954-0070 or drop us a line through the contact form. We usually get back within 30 minutes during business hours and we'll find a time that works.",
  },
  {
    q: "Do you provide free estimates?",
    a: "Yes. Free estimates, no strings attached. We'll walk you through the work and pricing up front so there are no surprises.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. Fully licensed and insured—your property and our crew are covered on every job.",
  },
  {
    q: "What areas do you serve?",
    a: "We're based in McKinney and serve the surrounding area: Frisco, Allen, Plano, and beyond. Just ask if you're not sure.",
  },
  {
    q: "Do you offer emergency services?",
    a: "We do. For urgent repairs, call anytime. We'll do our best to get out there as fast as we can.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 sm:py-32 bg-[#f5f0eb]">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Questions we get a lot
            </h2>
            <p className="mt-1.5 text-slate-600 text-[15px]">
              Quick answers to the usual stuff
            </p>
          </div>

          <div className="divide-y divide-slate-200/80">
            {faqs.map((faq, i) => (
              <div key={i} className="py-6 first:pt-0">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full text-left flex items-start justify-between gap-5 group"
                >
                  <span
                    className={`font-medium text-base leading-snug transition-colors ${
                      openIndex === i ? "text-primary-blue" : "text-slate-800 group-hover:text-slate-900"
                    }`}
                  >
                    {faq.q}
                  </span>
                  <span
                    className={`shrink-0 mt-0.5 w-6 h-6 flex items-center justify-center transition-all duration-200 ${
                      openIndex === i ? "rotate-45 text-primary-orange" : "text-slate-400 group-hover:text-slate-600"
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-out ${
                    openIndex === i ? "max-h-44" : "max-h-0"
                  }`}
                >
                  <p className="pt-3 pr-12 text-slate-600 text-[15px] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-primary-orange rounded-2xl p-8 sm:p-10 shadow-[0_8px_30px_-6px_rgba(194,65,12,0.5)] border-l-4 border-l-slate-900/20">
            <p className="text-white/90 text-sm font-semibold uppercase tracking-widest mb-2">
              Prefer to talk?
            </p>
            <a
              href={`tel:${PHONE.replace(/-/g, "")}`}
              className="inline-block text-3xl sm:text-4xl font-black text-white hover:text-slate-900 transition-colors tracking-tight"
            >
              {PHONE}
            </a>
            <p className="text-white/80 text-[15px] mt-2">Call or text anytime.</p>
            <a
              href={`tel:${PHONE.replace(/-/g, "")}`}
              className="mt-6 inline-flex items-center gap-2 bg-white text-primary-orange font-bold px-6 py-3 rounded-lg hover:bg-slate-100 transition-colors"
            >
              Call now
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
