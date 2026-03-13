"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

function SuccessContent() {
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan") || "membership";

  return (
    <>
      <Header />
      <main className="pt-24 min-h-screen bg-[#f5f0eb] flex items-center justify-center">
        <div className="container mx-auto px-4 max-w-lg text-center">
          <div className="bg-white rounded-2xl p-10 shadow-lg border border-slate-200">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">Payment successful!</h1>
            <p className="text-slate-600 mb-8">
              Thank you for joining our {plan} plan. We&apos;ll be in touch soon to get you set up.
            </p>
            <Link
              href="/"
              className="inline-block btn-primary text-white font-semibold px-8 py-4 rounded-xl hover:opacity-90 transition-opacity"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[#f5f0eb]">Loading...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
