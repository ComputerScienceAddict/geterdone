"use client";

import { PHONE } from "@/lib/constants";

export default function SpecialOffer() {
  return (
    <div className="bg-primary-orange text-white py-2.5">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-center text-sm">
        <span className="font-semibold">
          Save $25 on your service call — Call today!
        </span>
        <a
          href={`tel:${PHONE.replace(/-/g, "")}`}
          className="font-bold underline underline-offset-2 hover:no-underline"
        >
          {PHONE}
        </a>
      </div>
    </div>
  );
}
