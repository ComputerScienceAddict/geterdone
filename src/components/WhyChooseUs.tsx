"use client";

const items = [
  { title: "Licensed & insured", desc: "You're covered." },
  { title: "Upfront quotes", desc: "Price before we start." },
  { title: "We fix it right", desc: "Not happy? We'll make it right." },
  { title: "McKinney locals", desc: "Quick to respond." },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 sm:py-28 bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Why choose us
          </h2>
          <p className="mt-4 text-slate-400 text-[15px] leading-relaxed">
            No corporate runaround. A local team that shows up, quotes fair, and gets it done.
          </p>

          <ul className="mt-10 space-y-4">
            {items.map((item) => (
              <li key={item.title} className="flex items-start gap-4">
                <span className="text-primary-orange mt-1 font-bold">—</span>
                <div>
                  <span className="font-medium text-white">{item.title}</span>
                  <span className="text-slate-500 text-sm ml-2">{item.desc}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
