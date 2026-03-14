"use client";

import Link from "next/link";
import { MEMBERSHIP_PLANS, PHONE } from "@/lib/constants";
import { Home, Building2, Briefcase } from "lucide-react";

const planIcons = {
  residential: Home,
  commercial: Building2,
  business: Briefcase,
};

const plans = MEMBERSHIP_PLANS.map((p) => ({
  ...p,
  price: String(p.price),
}));

export default function MonthlyMembership() {
  return (
    <section id="membership" className="py-14 sm:py-20 lg:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-slate-50" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary-orange/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-4 sm:px-6 relative">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 mb-2 sm:mb-3">
            Membership plans
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto text-sm sm:text-base">
            Save on repairs with a monthly plan. Pick the tier that fits.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 max-w-5xl mx-auto items-stretch">
          {plans.map((plan) => {
            const Icon = planIcons[plan.id] || Home;
            const isPopular = plan.popular;
            return (
              <div
                key={plan.name}
                className={`relative rounded-xl sm:rounded-2xl p-6 sm:p-8 flex flex-col transition-all duration-300 ${
                  isPopular
                    ? "bg-primary-blue text-white shadow-xl shadow-primary-blue/25 ring-2 ring-primary-orange ring-offset-2 sm:ring-offset-4 ring-offset-white md:-mt-2 md:mb-2 z-10"
                    : "bg-white border border-slate-200 hover:border-slate-300 hover:shadow-lg"
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-primary-orange text-white text-xs font-bold px-3 py-1 rounded-full">
                      Most popular
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isPopular ? "bg-white/15" : "bg-slate-100"}`}>
                    <Icon className={isPopular ? "text-white" : "text-primary-orange"} size={24} strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className={`text-lg font-bold ${isPopular ? "text-white" : "text-slate-900"}`}>{plan.name}</h3>
                    <p className={`text-sm ${isPopular ? "text-blue-100" : "text-slate-500"}`}>{plan.description}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <span className={`text-4xl font-bold ${isPopular ? "text-white" : "text-slate-900"}`}>${plan.price}</span>
                  <span className={isPopular ? "text-blue-200" : "text-slate-500"}>/month</span>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className={`flex items-center gap-2.5 text-sm ${isPopular ? "text-blue-50" : "text-slate-600"}`}>
                      <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${isPopular ? "bg-white/20" : "bg-primary-orange/10"}`}>
                        <svg className={`w-3 h-3 ${isPopular ? "text-white" : "text-primary-orange"}`} fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/checkout?plan=${plan.id}`}
                  className={`block w-full text-center py-4 sm:py-3.5 rounded-xl font-semibold transition-colors min-h-[52px] flex items-center justify-center touch-manipulation ${
                    isPopular
                      ? "bg-primary-orange hover:bg-orange-500 text-white"
                      : "bg-slate-900 hover:bg-slate-800 text-white"
                  }`}
                >
                  Get started
                </Link>
              </div>
            );
          })}
        </div>

        <p className="text-center text-slate-500 mt-10 text-sm">
          Questions?{" "}
          <a href={`tel:${PHONE.replace(/-/g, "")}`} className="text-primary-blue font-medium hover:text-primary-orange transition-colors">
            Call {PHONE}
          </a>
        </p>
      </div>
    </section>
  );
}
