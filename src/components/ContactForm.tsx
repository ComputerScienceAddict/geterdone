"use client";

import { useState } from "react";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/constants";

const services = [
  "General Repairs",
  "HVAC Services",
  "Plumbing",
  "Electrical",
  "Painting",
  "Carpenter",
  "Home Renovation",
  "Emergency Repairs",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="py-20 bg-slate-100">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-orange-500 font-semibold uppercase tracking-wider text-sm mb-4">
              Working Hours
            </p>
            <h2 className="text-3xl font-bold text-slate-800 mb-6">
              Need any help? Hire us now!
            </h2>
            <div className="bg-white rounded-xl p-6 shadow-lg mb-6">
              <h3 className="font-bold text-slate-800 mb-4">Working Hours:</h3>
              <ul className="space-y-2 text-slate-600">
                <li><strong>Monday:</strong> 8:00am - 6:00pm</li>
                <li><strong>Tuesday:</strong> 7:00am - 6:00pm</li>
                <li><strong>Wednesday:</strong> 9:00am - 7:00pm</li>
                <li><strong>Thursday:</strong> 9:00am - 7:00pm</li>
                <li><strong>Friday:</strong> 9:00am - 7:00pm</li>
                <li><strong>Saturday:</strong> 12:00pm - 7:00pm</li>
                <li><strong>Sunday:</strong> Closed</li>
              </ul>
            </div>
            <p className="text-slate-600 mb-2">Need help?</p>
            <a
              href={`tel:${CONTACT_PHONE.replace(/-/g, "")}`}
              className="text-2xl font-bold text-blue-600"
            >
              {CONTACT_PHONE}
            </a>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">
              Get a Free Quote
            </h3>
            {submitted ? (
              <p className="text-green-600 font-semibold">
                Thank you! We&apos;ll contact you soon.
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-4"
              >
                <div>
                  <label htmlFor="name" className="block text-slate-700 font-medium mb-1">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-slate-700 font-medium mb-1">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Phone number"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-slate-700 font-medium mb-1">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Email address"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-slate-700 font-medium mb-1">Service</label>
                  <select
                    id="service"
                    name="service"
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-slate-700 font-medium mb-1">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Describe your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
