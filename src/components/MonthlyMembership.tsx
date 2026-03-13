"use client";

import Link from "next/link";
import { MEMBERSHIP_PLANS, PHONE } from "@/lib/constants";
import GradientText from "./GradientText";

const plans = MEMBERSHIP_PLANS.map((p) => ({
  ...p,
  price: String(p.price),
}));

const _legacyPlans = [
  {
    name: "Basic",
    price: "49",
    description: "Perfect for homeowners who need occasional help",
    features: [
      "Priority scheduling",
      "10% off all services",
      "Annual HVAC tune-up",
      "Phone support",
    ],
    popular: false,
  },
  {
    name: "Pro",
    price: "79",
    description: "Our most popular plan for busy homeowners",
    features: [
      "Same-day scheduling",
      "15% off all services",
      "Quarterly maintenance",
      "24/7 emergency support",
      "Dedicated account manager",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: "99",
    description: "Complete coverage for property managers",
    features: [
      "Instant scheduling",
      "20% off all services",
      "Monthly maintenance",
      "24/7 priority support",
      "Multiple properties",
      "Free estimates",
    ],
    popular: false,
  },
];

export default function MonthlyMembership() {
  return (
    <section id="membership" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white" />

      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <span className="inline-block text-primary-orange font-semibold text-sm uppercase tracking-wider mb-3">
            Membership Plans
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Save more with <GradientText colors={["#1e40af", "#f97316", "#1e40af"]} animationSpeed={6} className="inline">monthly plans</GradientText>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Join our membership program for exclusive discounts and priority service
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-white rounded-3xl p-8 border-2 transition-all duration-300 ${
                plan.popular
                  ? "border-primary-orange shadow-2xl shadow-primary-orange/20 scale-105 z-10"
                  : "border-slate-200 hover:border-slate-300 shadow-sm hover:shadow-xl"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-primary-orange text-white text-xs font-bold px-4 py-2 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-slate-900">${plan.price}</span>
                  <span className="text-slate-500">/month</span>
                </div>
                <p className="text-sm text-slate-500 mt-2">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-slate-600">
                    <div className="w-5 h-5 rounded-full bg-primary-blue flex items-center justify-center shrink-0">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href={`/checkout?plan=${plan.id}`}
                className={`block w-full text-center py-4 rounded-xl font-semibold transition-all ${
                  plan.popular
                    ? "btn-primary text-white"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                }`}
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-500 mt-10">
          Questions? Call{" "}
          <a href={`tel:${PHONE.replace(/-/g, "")}`} className="text-primary-blue font-semibold hover:text-primary-orange transition-colors">
            {PHONE}
          </a>
        </p>
      </div>
    </section>
  );
}
