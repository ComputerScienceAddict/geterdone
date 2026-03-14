"use client";

import { PHONE } from "@/lib/constants";

export default function SpecialOffer() {
  return (
    <div className="bg-primary-orange text-white py-2.5 sm:py-3">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-6 text-center text-xs sm:text-sm">
        <span className="font-medium">Licensed · McKinney, TX</span>
        <a
          href={`tel:${PHONE.replace(/-/g, "")}`}
          className="font-bold underline underline-offset-2 hover:no-underline py-1 touch-manipulation"
        >
          {PHONE}
        </a>
      </div>
    </div>
  );
}
