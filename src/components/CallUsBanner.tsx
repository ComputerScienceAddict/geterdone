"use client";

import { PHONE } from "@/lib/constants";

export default function CallUsBanner() {
  return (
    <section className="py-8 border-y border-slate-200 bg-[#f5f0eb]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-700 text-[15px] text-center sm:text-left">
            Need help? Give us a call.
          </p>
          <a
            href={`tel:${PHONE.replace(/-/g, "")}`}
            className="font-bold text-primary-blue hover:text-primary-orange transition-colors text-lg"
          >
            {PHONE}
          </a>
        </div>
      </div>
    </section>
  );
}
