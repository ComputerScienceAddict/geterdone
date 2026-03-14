"use client";

import Link from "next/link";
import Image from "next/image";
const features = [
  {
    title: "High Quality Work",
    desc: "World best handyman on low hanging fruit to identify a ballpark value.",
    icon: "🔧",
  },
  {
    title: "Smart Repair System",
    desc: "World best handyman on low hanging fruit to identify a ballpark value.",
    icon: "⚙️",
  },
];

const quickLinks = [
  { label: "Request Services", href: "#contact" },
  { label: "Special Offers", href: "/membership" },
  { label: "Visit Our News & Blog", href: "#blog" },
  { label: "Become a Franchisee", href: "#contact" },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-orange/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary-blue/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-4 relative">
        {/* Section headers - Fixhero style */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 text-primary-orange font-bold text-xs uppercase tracking-widest mb-4">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16z" clipRule="evenodd" />
            </svg>
            ABOUT OUR COMPANY
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 max-w-3xl mx-auto">
            We provide your all required <span className="text-primary-orange">handyman</span> services into your location
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: image */}
          <div className="relative order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/projects/electrical-work.png"
                alt="Handyman at work"
                width={584}
                height={438}
                className="w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>

          {/* Right: content */}
          <div className="order-1 lg:order-2">
            <p className="text-slate-600 leading-relaxed mb-8">
              World best handyman on low hanging fruit to identify a ballpark value added activity
              DevOps, immersion along the information highway will close the loop on focusing.
            </p>

            <div className="space-y-6 mb-10">
              {features.map((f) => (
                <div key={f.title} className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary-orange/10 flex items-center justify-center text-xl">
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg mb-1">{f.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick links - Fixhero style */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {quickLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="group flex items-center gap-4 p-4 rounded-xl border border-slate-200 bg-white hover:border-primary-orange/50 hover:shadow-md transition-all"
                >
                  <span className="text-primary-orange group-hover:scale-110 transition-transform">→</span>
                  <span className="font-semibold text-slate-800 group-hover:text-primary-orange transition-colors">
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
