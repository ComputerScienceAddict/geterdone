"use client";

import { useState } from "react";
import { SITE_CONFIG } from "@/lib/constants";

export default function ServiceSearchForm() {
  const [search, setSearch] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `#services?q=${encodeURIComponent(search)}`;
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="w-full max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6 border border-slate-200"
    >
      <label htmlFor="service-search" className="block text-slate-700 font-semibold mb-3">
        Find Your Local {SITE_CONFIG.shortName}:
      </label>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          id="service-search"
          type="search"
          placeholder="Enter your city or zip code..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-orange focus:border-transparent text-slate-800"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-primary-orange hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors whitespace-nowrap"
        >
          Search Now
        </button>
      </div>
    </form>
  );
}
