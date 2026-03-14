"use client";

import { useState } from "react";
import { PHONE, EMAIL, LOCATION } from "@/lib/constants";

const hours = [
  { day: "Monday", time: "8:00am - 6:00pm" },
  { day: "Tuesday", time: "7:00am - 6:00pm" },
  { day: "Wednesday", time: "9:00am - 7:00pm" },
  { day: "Thursday", time: "9:00am - 7:00pm" },
  { day: "Friday", time: "9:00am - 7:00pm" },
  { day: "Saturday", time: "12:00am - 7:00pm" },
  { day: "Sunday", time: "closed" },
];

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
    <section id="contact" className="py-20 sm:py-28 bg-[#f5f0eb] relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-primary-orange font-bold text-xs uppercase tracking-widest mb-4">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16z" clipRule="evenodd" />
            </svg>
            OUR WORKING TIME
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900">
            Need any help? To hire us now!
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left - Working Hours */}
          <div className="lg:col-span-5">
            <h5 className="text-lg font-bold text-slate-900 mb-6">Working Hours:</h5>
            <div className="space-y-0 divide-y divide-slate-200/80 bg-white rounded-2xl p-6 border border-slate-200/80">
              {hours.map((h) => (
                <div key={h.day} className="flex justify-between py-4 first:pt-0 last:pb-0">
                  <span className="font-medium text-slate-900">{h.day}:</span>
                  <span className={h.time === "closed" ? "text-primary-orange font-medium" : "text-slate-600"}>
                    {h.time}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-primary-orange/20 flex items-center justify-center shrink-0">
                <svg className="w-7 h-7 text-primary-orange" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
              </div>
              <div>
                <p className="text-slate-500 text-sm">Need Help?</p>
                <a
                  href={`tel:${PHONE.replace(/-/g, "")}`}
                  className="text-xl font-bold text-slate-900 hover:text-primary-orange transition-colors"
                >
                  {PHONE}
                </a>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-8 lg:p-10 border border-slate-200/90 shadow-lg">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Get a Free Quote</h3>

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
                  <div className="grid sm:grid-cols-2 gap-5">
                    <input
                      type="text"
                      placeholder="Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-lg border border-slate-200 focus:border-primary-orange focus:ring-1 focus:ring-primary-orange/20 outline-none transition-colors"
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-lg border border-slate-200 focus:border-primary-orange focus:ring-1 focus:ring-primary-orange/20 outline-none transition-colors"
                      required
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-lg border border-slate-200 focus:border-primary-orange focus:ring-1 focus:ring-primary-orange/20 outline-none transition-colors"
                      required
                    />
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-lg border border-slate-200 focus:border-primary-orange focus:ring-1 focus:ring-primary-orange/20 outline-none transition-colors bg-white"
                      required
                    >
                      <option value="">Select Services</option>
                      <option value="HVAC">HVAC</option>
                      <option value="Plumbing">Plumbing</option>
                      <option value="Electrical">Electrical</option>
                      <option value="General Repairs">General Repairs</option>
                      <option value="Painting">Painting</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <textarea
                    placeholder="Your message..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3.5 rounded-lg border border-slate-200 focus:border-primary-orange focus:ring-1 focus:ring-primary-orange/20 outline-none transition-colors resize-none"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full bg-primary-orange hover:bg-primary-orange/90 text-white font-bold py-4 rounded-xl transition-all"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
