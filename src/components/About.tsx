"use client";

import Link from "next/link";
import Image from "next/image";

const features = [
  {
    title: "Quality Work",
    desc: "Every job done right the first time with quality materials and skilled craftsmanship.",
    bg: "bg-primary-blue",
  },
  {
    title: "Fast & Reliable",
    desc: "Same-day service when you need it. We show up when we say we will.",
    bg: "bg-primary-orange",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Accent shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-orange/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary-blue/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="pl-8 border-l-4 border-primary-orange">
            <span className="inline-block bg-primary-orange text-white font-bold text-xs uppercase tracking-widest px-3 py-1 rounded mb-6">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
              Your McKinney handyman for repairs, renovations & HVAC
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Get Er Done has been serving McKinney and the surrounding area for years.
              From minor fixes to full renovations, we show up on time, quote fairly,
              and do the job right.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {features.map((f) => (
                <div
                  key={f.title}
                  className={`${f.bg} rounded-2xl p-6 text-white hover:scale-[1.02] transition-transform shadow-lg`}
                >
                  <div className="w-10 h-0.5 bg-white/50 mb-5" aria-hidden />
                  <h3 className="font-bold text-lg mb-2">{f.title}</h3>
                  <p className="text-white/90 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href="#contact"
                className="bg-primary-orange hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold transition-all hover:scale-105 hover:shadow-lg hover:shadow-orange-500/30"
              >
                Request Service
              </Link>
              <Link
                href="/membership"
                className="border-2 border-primary-blue text-primary-blue hover:bg-primary-blue hover:text-white px-8 py-4 rounded-xl font-bold transition-all"
              >
                View Special Offers
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl ring-2 ring-white">
              <Image
                src="/projects/electrical-work.png"
                alt="Handyman at work"
                width={584}
                height={438}
                className="w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
