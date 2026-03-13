"use client";

import { useState } from "react";
import { PHONE, EMAIL, LOCATION } from "@/lib/constants";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:${EMAIL}?subject=Quote Request from ${formData.name}&body=${encodeURIComponent(
      `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nService: ${formData.service}\nMessage: ${formData.message}`
    )}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-32 bg-[#f5f0eb] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-orange/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left side - Info */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-5">
              Get in touch
            </h2>
            <p className="text-slate-600 mb-12 max-w-md text-[16px] leading-relaxed">
              Call, email, or fill out the form. We usually respond within a few hours.
            </p>

            <div className="space-y-0 divide-y divide-slate-200/80">
              <a
                href={`tel:${PHONE.replace(/-/g, "")}`}
                className="flex items-center sm:items-baseline justify-between gap-4 py-4 sm:py-5 group min-h-[44px]"
              >
                <span className="text-slate-500 text-sm w-20 shrink-0">Phone</span>
                <span className="text-lg font-bold text-slate-900 group-hover:text-primary-orange transition-colors text-right">
                  {PHONE}
                </span>
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center sm:items-baseline justify-between gap-4 py-4 sm:py-5 group min-h-[44px]"
              >
                <span className="text-slate-500 text-sm w-20 shrink-0">Email</span>
                <span className="text-lg font-bold text-slate-900 break-all group-hover:text-primary-orange transition-colors text-right">
                  {EMAIL}
                </span>
              </a>
              <div className="flex items-center sm:items-baseline justify-between gap-4 py-4 sm:py-5 min-h-[44px]">
                <span className="text-slate-500 text-sm w-20 shrink-0">Office</span>
                <span className="text-lg font-bold text-slate-900 text-right">{LOCATION}</span>
              </div>
            </div>
          </div>

          {/* Right side - Form */}
          <div className="bg-white rounded-2xl p-8 lg:p-10 border border-slate-200/90 border-l-4 border-l-primary-orange shadow-[0_8px_30px_-8px_rgba(0,0,0,0.12)]">
            <div className="w-12 h-0.5 bg-primary-orange mb-6" aria-hidden />
            <h3 className="text-2xl font-bold text-slate-900 mb-8">
              Request a quote
            </h3>

            {submitted ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-lg font-semibold text-slate-900 mb-2">Thank you!</p>
                <p className="text-slate-600">We&apos;ll contact you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-lg border border-slate-200 focus:border-primary-blue focus:ring-1 focus:ring-primary-blue/20 outline-none transition-colors text-slate-900 placeholder:text-slate-400"
                    required
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-lg border border-slate-200 focus:border-primary-blue focus:ring-1 focus:ring-primary-blue/20 outline-none transition-colors text-slate-900 placeholder:text-slate-400"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-lg border border-slate-200 focus:border-primary-blue focus:ring-1 focus:ring-primary-blue/20 outline-none transition-colors text-slate-900 placeholder:text-slate-400"
                    required
                  />
                </div>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-lg border border-slate-200 focus:border-primary-blue focus:ring-1 focus:ring-primary-blue/20 outline-none transition-colors text-slate-900 bg-white"
                  required
                >
                  <option value="">Select Service</option>
                  <option value="HVAC">HVAC</option>
                  <option value="Plumbing">Plumbing</option>
                  <option value="Electrical">Electrical</option>
                  <option value="General Repairs">General Repairs</option>
                  <option value="Painting">Painting</option>
                  <option value="Other">Other</option>
                </select>
                <textarea
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3.5 rounded-lg border border-slate-200 focus:border-primary-blue focus:ring-1 focus:ring-primary-blue/20 outline-none transition-colors text-slate-900 placeholder:text-slate-400 resize-none"
                  required
                />
                <button
                  type="submit"
                  className="w-full btn-primary text-white font-semibold py-4 rounded-xl text-base min-h-[48px]"
                >
                  Send
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
