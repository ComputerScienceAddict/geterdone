"use client";

export default function ServiceFeatureBoxes() {
  return (
    <section className="py-12 sm:py-16 bg-[#f5f0eb] border-y border-slate-200/60">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 sm:gap-8 text-center sm:text-left">
          <div>
            <h3 className="font-semibold text-slate-900">Flexible scheduling</h3>
            <p className="text-slate-600 text-sm mt-0.5">Same-day and emergency available</p>
          </div>
          <div className="hidden sm:block w-px h-12 bg-slate-300" />
          <div>
            <h3 className="font-semibold text-slate-900">Upfront pricing</h3>
            <p className="text-slate-600 text-sm mt-0.5">Quote before we start</p>
          </div>
          <div className="hidden sm:block w-px h-12 bg-slate-300" />
          <div>
            <h3 className="font-semibold text-slate-900">Licensed & insured</h3>
            <p className="text-slate-600 text-sm mt-0.5">We stand behind the work</p>
          </div>
        </div>
      </div>
    </section>
  );
}
