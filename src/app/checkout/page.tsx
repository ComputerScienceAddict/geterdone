"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MEMBERSHIP_PLANS, PHONE } from "@/lib/constants";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const planIds = ["residential", "commercial", "business"] as const;
type PlanId = (typeof planIds)[number];

function CheckoutContent() {
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan") as PlanId | null;
  const [planId, setPlanId] = useState<PlanId>(planParam && planIds.includes(planParam) ? planParam : "commercial");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const plan = MEMBERSHIP_PLANS.find((p) => p.id === planId) ?? MEMBERSHIP_PLANS[1];

  const handleCheckout = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planId: plan.id,
          planName: plan.name,
          amount: plan.price,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create checkout");
      if (data.url) window.location.href = data.url;
      else throw new Error("No checkout URL returned");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <main className="pt-24 min-h-screen bg-[#f5f0eb]">
        <div className="container mx-auto px-4 py-12 sm:py-16">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/membership"
              className="inline-flex items-center gap-2 text-primary-blue hover:text-primary-orange font-medium text-sm mb-8 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Back to plans
            </Link>

            <div className="mb-10">
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                Complete your order
              </h1>
              <p className="mt-2 text-slate-600">
                Choose your plan and pay securely. You&apos;ll be redirected to Stripe to enter your card.
              </p>
            </div>

            <div className="grid lg:grid-cols-5 gap-8 lg:gap-10">
              {/* Plan selection */}
              <div className="lg:col-span-3 space-y-6">
                <div>
                  <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
                    Select plan
                  </h2>
                  <div className="grid grid-cols-3 gap-3 sm:gap-4">
                    {MEMBERSHIP_PLANS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPlanId(p.id as PlanId)}
                        className={`relative p-5 rounded-2xl border-2 text-left transition-all ${
                          planId === p.id
                            ? "border-primary-orange bg-white shadow-lg shadow-primary-orange/10 ring-2 ring-primary-orange/20"
                            : "border-slate-200 hover:border-slate-300 bg-white"
                        }`}
                      >
                        {p.popular && (
                          <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-primary-orange text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                            Popular
                          </span>
                        )}
                        <div className="font-bold text-slate-900">{p.name}</div>
                        <div className="text-2xl font-black text-primary-blue mt-1">${p.price}</div>
                        <div className="text-slate-400 text-sm">/month</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Order summary card */}
                <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
                  <div className="p-6 sm:p-8 border-b border-slate-100">
                    <h3 className="font-bold text-lg text-slate-900">{plan.name} Plan</h3>
                    <p className="text-slate-600 text-[15px] mt-1">{plan.description}</p>
                  </div>
                  <ul className="p-6 sm:p-8 pt-0 space-y-4">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-slate-700">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-orange/10 mt-0.5">
                          <svg className="w-3 h-3 text-primary-orange" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <span className="text-[15px]">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Sticky sidebar */}
              <div className="lg:col-span-2">
                <div className="lg:sticky lg:top-28">
                  <div className="bg-white rounded-2xl border border-slate-200/90 shadow-lg p-6 sm:p-8">
                    <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
                      Order total
                    </h3>
                    <div className="flex items-baseline justify-between mb-6">
                      <span className="text-slate-600">Due today</span>
                      <span className="text-3xl font-black text-slate-900">${plan.price}</span>
                    </div>

                    {error && (
                      <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl">
                        <p className="text-red-700 text-sm font-medium">{error}</p>
                      </div>
                    )}

                    <button
                      onClick={handleCheckout}
                      disabled={loading}
                      className="w-full bg-primary-orange hover:bg-primary-orange/90 text-white font-bold py-4 px-6 rounded-xl text-lg transition-all hover:shadow-xl hover:shadow-primary-orange/30 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:shadow-none"
                    >
                      {loading ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Redirecting…
                        </span>
                      ) : (
                        `Pay $${plan.price}`
                      )}
                    </button>

                    <div className="mt-6 pt-6 border-t border-slate-100">
                      <div className="flex items-center gap-2 text-slate-500 text-sm">
                        <svg className="w-4 h-4 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                        <span>Secure payment via Stripe</span>
                      </div>
                      <a
                        href={`tel:${PHONE.replace(/-/g, "")}`}
                        className="mt-4 inline-block text-primary-blue hover:text-primary-orange font-medium text-sm transition-colors"
                      >
                        Questions? Call {PHONE}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#f5f0eb]">
        <div className="animate-pulse text-slate-500">Loading…</div>
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  );
}
