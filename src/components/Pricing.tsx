"use client";

import Link from "next/link";
import { MEMBERSHIP_PLANS } from "@/lib/constants";

export default function Pricing() {
  return (
    <section className="py-20 sm:py-28 bg-[#f5f0eb]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-primary-orange font-bold text-xs uppercase tracking-widest mb-4">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16z" clipRule="evenodd" />
            </svg>
            PRICING PLAN
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900">
            Power up your savings with our flexible pricing plans
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {MEMBERSHIP_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white rounded-2xl p-8 border-2 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                plan.popular ? "border-primary-orange shadow-lg" : "border-slate-200 hover:border-primary-orange/50"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-orange text-white text-xs font-bold uppercase px-4 py-1 rounded-full">
                  Popular
                </span>
              )}
              <h3 className="text-xl font-bold text-slate-900 mb-4">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-2xl font-bold text-slate-900">$</span>
                <span className="text-4xl font-black text-slate-900">{plan.price}.00</span>
                <span className="text-slate-500 text-sm ml-1">Per Month</span>
              </div>
              <p className="text-slate-600 text-sm mb-6">{plan.description}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-700 text-sm">
                    <svg className="w-5 h-5 text-primary-orange shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/membership"
                className={`block w-full text-center font-bold py-4 rounded-xl transition-all ${
                  plan.popular
                    ? "bg-primary-orange hover:bg-primary-orange/90 text-white hover:shadow-lg"
                    : "bg-slate-100 hover:bg-primary-orange hover:text-white text-slate-900"
                }`}
              >
                Start Work Today
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
