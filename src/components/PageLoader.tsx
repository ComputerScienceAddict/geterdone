"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const handleLoad = () => {
      setVisible(false);
      setTimeout(() => setMounted(false), 500); // Wait for fade-out
    };

    if (document.readyState === "complete") {
      const timer = setTimeout(handleLoad, 300);
      return () => clearTimeout(timer);
    }

    window.addEventListener("load", handleLoad);
    const fallback = setTimeout(handleLoad, 3000);
    return () => {
      window.removeEventListener("load", handleLoad);
      clearTimeout(fallback);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      id="pre-load"
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-[#f5f0eb] transition-opacity duration-500 ease-out ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      aria-hidden={!visible}
    >
      <div id="loader" className="loader-container flex flex-col items-center gap-6">
        <div
          className="loader-icon relative"
          style={{ animation: "loader-pulse 1.5s ease-in-out infinite" }}
        >
          <Image
            src="/logo.png"
            alt="Get Er Done Handyman"
            width={180}
            height={54}
            className="h-14 w-auto sm:h-16 sm:w-auto object-contain"
            priority
          />
        </div>
      </div>
    </div>
  );
}
