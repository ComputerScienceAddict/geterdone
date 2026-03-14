"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const testimonials = [
  { name: "Sarah M.", title: "Customer", text: "Fixed our AC quickly and professionally. Friendly, fair, highly recommend.", avatar: null },
  { name: "Michael R.", title: "Customer", text: "My go-to for all repairs. Reliable, fair pricing, quality work every time.", avatar: null },
  { name: "Jennifer L.", title: "Customer", text: "Transformed our bathroom. On time, on budget, exceeded expectations.", avatar: null },
  { name: "David K.", title: "Customer", text: "Office HVAC went out in summer—back up same day. Truly professional.", avatar: null },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const t = testimonials[index];

  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 5000);
    return () => clearInterval(id);
  }, [isPaused]);

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-[#f5f0eb]">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-2 text-primary-orange font-bold text-xs uppercase tracking-widest mb-4">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16z" clipRule="evenodd" />
              </svg>
              TESTIMONIALS
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
              What our customer feedback
            </h2>
            <div className="flex items-center gap-2 mb-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <span key={i} className="text-amber-400">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </span>
              ))}
            </div>
            <p className="text-slate-600 text-sm">
              Our customer rating of 4.5 /5 averages from 1.2k Review on the Calculate
            </p>
          </div>

          <div
            className="lg:col-span-8"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-lg border border-slate-200/80">
              <span className="text-4xl text-slate-200 font-serif leading-none select-none">&ldquo;</span>
              <blockquote className="text-slate-700 text-lg sm:text-xl leading-relaxed mt-2">
                {t.text}
              </blockquote>
              <div className="flex items-center gap-4 mt-6">
                <div className="w-14 h-14 rounded-full bg-primary-orange/20 flex items-center justify-center text-primary-orange font-bold text-lg">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-slate-900">{t.name}</p>
                  <p className="text-slate-500 text-sm">{t.title}. (Get Er Done Handyman)</p>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-2 w-2 rounded-full transition-all ${
                    i === index ? "bg-primary-orange scale-125" : "bg-slate-300 hover:bg-slate-400"
                  }`}
                  aria-label={`View testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
