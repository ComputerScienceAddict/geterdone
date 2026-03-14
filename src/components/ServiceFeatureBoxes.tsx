"use client";

import { Clock, CheckCircle2, DollarSign } from "lucide-react";

const items = [
  {
    title: "Here When You Need Us",
    desc: "Same-day and next-day service for McKinney and surrounding areas. We work around your schedule—weekends included.",
    Icon: Clock,
  },
  {
    title: "Quality Work, Every Time",
    desc: "Licensed, insured, and experienced. We stand behind our repairs—no callbacks, no surprises.",
    Icon: CheckCircle2,
  },
  {
    title: "Upfront Pricing",
    desc: "We quote before we start. No hidden fees or surprise charges. You know the cost before any work begins.",
    Icon: DollarSign,
  },
];

export default function ServiceFeatureBoxes() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {items.map((item) => (
            <div
              key={item.title}
              className="group flex flex-col sm:flex-row md:flex-col gap-3 sm:gap-4 p-5 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl border border-slate-200 bg-slate-50/50 hover:border-primary-orange/40 hover:bg-white hover:shadow-lg transition-all duration-300"
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary-orange/10 flex items-center justify-center text-primary-orange group-hover:bg-primary-orange group-hover:text-white transition-colors">
                <item.Icon className="w-7 h-7" strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
