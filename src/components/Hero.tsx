"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
  Home,
  Hammer,
  Plug,
  Drill,
  Wrench,
  Settings,
  PencilRuler,
  Droplets,
  Sun,
  Paintbrush,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

// Icons in clockwise order (starting at top) - matches Fixhero-style circular design
const CIRCLE_ICONS = [
  { icon: Home, label: "Home" },
  { icon: Hammer, label: "Carpentry" },
  { icon: Plug, label: "Electrical" },
  { icon: Drill, label: "Installation" },
  { icon: Wrench, label: "Maintenance" },
  { icon: Settings, label: "Mechanical" },
  { icon: PencilRuler, label: "Planning" },
  { icon: Droplets, label: "Plumbing" },
  { icon: Sun, label: "Energy" },
  { icon: Paintbrush, label: "Painting" },
];

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState("");
  const [radius, setRadius] = useState(120);

  useEffect(() => {
    const updateRadius = () => {
      const w = window.innerWidth;
      if (w >= 1280) setRadius(215);
      else if (w >= 1024) setRadius(185);
      else if (w >= 640) setRadius(150);
      else setRadius(110);
    };
    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `/#services${searchQuery ? `?q=${encodeURIComponent(searchQuery)}` : ""}`;
  };

  const totalIcons = CIRCLE_ICONS.length;

  return (
    <section className="relative min-h-[80vh] sm:min-h-[85vh] lg:min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 to-white pt-20 sm:pt-24 pb-8">
      {/* Accent strip */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 sm:w-2 bg-primary-orange" />

      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-16 relative">
        {/* Hero content - side by side on lg+ */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between lg:gap-12 xl:gap-16 max-w-7xl mx-auto">
          {/* Left: text content */}
          <div className="text-center lg:text-left flex-1 lg:max-w-xl xl:max-w-2xl mb-6 sm:mb-8 lg:mb-0 order-2 lg:order-1">
            <p className="text-slate-600 text-sm mb-3 sm:mb-4">
              Licensed handyman & HVAC · McKinney, TX
            </p>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-tight text-slate-900 mb-3 sm:mb-4 tracking-tight">
              For All Your
              <br />
              <span className="text-primary-orange">Big And Small</span> Repair & Maintenance Needs
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-5 sm:mb-6">
              Licensed handyman and HVAC in McKinney. Upfront pricing, quality work, no hassle.
            </p>
            <Link
              href="#contact"
              className="inline-block w-full sm:w-auto text-center bg-primary-orange hover:bg-orange-600 text-white font-bold px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl text-base sm:text-lg transition-colors min-h-[48px] flex items-center justify-center"
            >
              Get a Free Quote
            </Link>
          </div>

          {/* Right: circular service layout */}
          <div className="relative w-full flex-shrink-0 flex items-center justify-center min-h-[280px] sm:min-h-[360px] md:min-h-[420px] lg:min-h-[500px] lg:w-[500px] xl:w-[580px] order-1 lg:order-2">
            <div
              className="relative flex items-center justify-center"
              style={{
                width: "min(100%, 640px)",
                aspectRatio: "1",
              }}
            >
              {/* Soft radial background glow */}
              <div
                className="absolute rounded-full"
                style={{
                  width: "100%",
                  height: "100%",
                  maxWidth: "640px",
                  maxHeight: "640px",
                  background:
                    "radial-gradient(circle, rgba(219, 234, 254, 0.6) 0%, rgba(219, 234, 254, 0) 70%)",
                }}
              />

              {/* Dashed circle path */}
              <div
                className="absolute border-2 border-dashed border-blue-200 rounded-full"
                style={{
                  width: `${radius * 2}px`,
                  height: `${radius * 2}px`,
                }}
              />

              {/* Floating icons in circle */}
              <div className="absolute inset-0 flex items-center justify-center">
                {CIRCLE_ICONS.map((item, index) => {
                  const angle = (index * (360 / totalIcons)) - 90;
                  const x = Math.cos((angle * Math.PI) / 180) * radius;
                  const y = Math.sin((angle * Math.PI) / 180) * radius;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={index}
                      href="#services"
                      className="absolute flex items-center justify-center w-11 h-11 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-white rounded-full shadow-lg border border-blue-50 text-blue-600 hover:text-primary-orange active:scale-95 lg:hover:scale-110 hover:border-primary-orange/30 transition-all duration-300 cursor-pointer touch-manipulation"
                      style={{
                        transform: `translate(${x}px, ${y}px)`,
                      }}
                      aria-label={item.label}
                    >
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" strokeWidth={1.5} />
                    </Link>
                  );
                })}
              </div>

              {/* Central logo */}
              <div className="relative z-10 w-28 h-28 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 xl:w-64 xl:h-64 rounded-full overflow-hidden bg-white shadow-xl ring-4 ring-primary-orange/20 flex items-center justify-center p-2 sm:p-3 lg:p-4">
                <img
                  src="/logo.png"
                  alt="Get Er Done Handyman"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Find Your Local search */}
        <div className="mt-6 sm:mt-10 max-w-2xl mx-auto px-0">
          <form
            onSubmit={handleSearch}
            className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-slate-200 p-4 sm:p-6"
          >
            <label className="block text-slate-700 font-semibold mb-2 sm:mb-3 text-sm sm:text-base">
              Find your service
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="search"
                placeholder="Service, zip, or city"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 min-h-[48px] px-4 py-3 text-base border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-orange focus:border-transparent text-slate-800"
              />
              <button
                type="submit"
                className="min-h-[48px] px-6 py-3 bg-primary-orange hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors whitespace-nowrap touch-manipulation"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
