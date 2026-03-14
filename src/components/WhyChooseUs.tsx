"use client";

import Image from "next/image";

const points = [
  { title: "Licensed & insured", desc: "Fully licensed handyman and HVAC. Your home is protected." },
  { title: "Upfront pricing", desc: "We quote before we work. No surprise bills when we're done." },
  { title: "Local to McKinney", desc: "We're in your neighborhood—faster response, personal service." },
  { title: "Fast response", desc: "Same-day and next-day availability. Urgent repairs? We'll get there." },
];

export default function WhyChooseUs() {
  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-slate-900 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-orange/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-40" />

      <div className="container mx-auto px-4 sm:px-6 relative">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center">
          <div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4">
              Why McKinney homeowners choose us
            </h2>
            <p className="text-slate-400 leading-relaxed mb-8 sm:mb-10 text-sm sm:text-base">
              We're not a national franchise—we're your local handyman. Licensed, insured, and focused on doing the job right the first time. No upselling, no hidden fees.
            </p>

            <div className="space-y-5 sm:space-y-6">
              {points.map((p) => (
                <div key={p.title} className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-orange/20 flex items-center justify-center mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-orange" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">{p.title}</h3>
                    <p className="text-slate-500 text-sm mt-0.5">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10">
              <Image
                src="/projects/electrical-work.png"
                alt="Handyman at work"
                width={766}
                height={735}
                className="w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
