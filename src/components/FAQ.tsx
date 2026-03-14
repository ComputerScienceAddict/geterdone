"use client";

import { useState } from "react";
import { PHONE } from "@/lib/constants";
import Image from "next/image";

const faqs = [
  { q: "Q: 01. How can I schedule an appointment with Get Er Done Handyman?", a: "Give us a call at 469-954-0070 or use the contact form. We usually get back within 30 minutes during business hours and we'll find a time that works." },
  { q: "Q: 02. Can I get an estimate or price quote for my job?", a: "Yes. Free estimates, no strings attached. We'll walk you through the work and pricing up front so there are no surprises." },
  { q: "Q: 03. Does Get Er Done Handyman have a guarantee?", a: "Yes. We stand behind our work. Fully licensed and insured—your property and our crew are covered on every job." },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left - FAQ image + Call */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] max-w-md">
              <Image
                src="https://handyman.fixherotheme.com/wp-content/uploads/2023/09/faq-img-min.jpg"
                alt="Handyman service"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="bg-primary-orange rounded-2xl p-6 text-center sm:text-left">
              <p className="text-white/90 text-sm font-semibold uppercase tracking-wider mb-2">
                Call Any Time
              </p>
              <a
                href={`tel:${PHONE.replace(/-/g, "")}`}
                className="text-2xl font-black text-white hover:text-slate-100 transition-colors"
              >
                {PHONE}
              </a>
            </div>
          </div>

          {/* Right - Accordion */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-primary-orange font-bold text-xs uppercase tracking-widest mb-4">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16z" clipRule="evenodd" />
              </svg>
              ASKED QUESTION
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-8">
              Any questions? We&apos;re here to help...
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
      </div>
    </section>
  );
}
