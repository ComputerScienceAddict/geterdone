"use client";

import { useState, useEffect } from "react";

const testimonials = [
  { name: "Sarah M.", text: "Fixed our AC quickly and professionally. Friendly, fair, highly recommend." },
  { name: "Michael R.", text: "My go-to for all repairs. Reliable, fair pricing, quality work every time." },
  { name: "Jennifer L.", text: "Transformed our bathroom. On time, on budget, exceeded expectations." },
  { name: "David K.", text: "Office HVAC went out in summer—back up same day. Truly professional." },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const t = testimonials[index];

  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6000);
    return () => clearInterval(id);
  }, [isPaused]);

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-[#f5f0eb]">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            What customers say
          </h2>
          <p className="mt-1.5 text-slate-600 text-[15px]">
            Real people, real results
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div
            className="relative py-10 sm:py-14 px-6 sm:px-12"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <span className="absolute top-6 left-6 sm:left-10 text-6xl sm:text-7xl font-serif text-slate-200 leading-none select-none">
              &ldquo;
            </span>
            <blockquote className="relative text-slate-700 text-lg sm:text-xl leading-relaxed italic pl-8 sm:pl-12">
              {t.text}
            </blockquote>
            <p className="relative mt-6 pl-8 sm:pl-12 text-slate-500 text-[15px]">
              — {t.name}
            </p>
          </div>

          <div className="flex justify-center gap-2 mt-4">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-1.5 w-1.5 rounded-full transition-all ${
                  i === index ? "bg-slate-700 scale-125" : "bg-slate-300 hover:bg-slate-400"
                }`}
                aria-label={`View testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
