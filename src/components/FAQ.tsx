"use client";

import { useState } from "react";
import { PHONE } from "@/lib/constants";

const faqs = [
  { q: "How do I schedule?", a: "Call 469-954-0070 or use the contact form. We respond within 30 minutes during business hours." },
  { q: "Do you give free estimates?", a: "Yes. We'll walk you through the work and pricing up front—no surprises." },
  { q: "Are you licensed and insured?", a: "Yes. Fully licensed and insured. Your property and our crew are covered on every job." },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-14 sm:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">
            FAQs
          </h2>

            <div className="space-y-2">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className={`rounded-xl border transition-colors ${
                    openIndex === i ? "border-primary-orange/50 bg-slate-50" : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full text-left flex items-center justify-between gap-4 p-5 group"
                  >
                    <span className={`font-medium text-sm sm:text-base ${openIndex === i ? "text-primary-orange" : "text-slate-800"}`}>
                      {faq.q}
                    </span>
                    <span
                      className={`shrink-0 w-8 h-8 flex items-center justify-center rounded-lg transition-all ${
                        openIndex === i ? "bg-primary-orange text-white rotate-180" : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                      }`}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openIndex === i ? "max-h-40" : "max-h-0"
                    }`}
                  >
                    <p className="px-5 pb-5 text-slate-600 text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
