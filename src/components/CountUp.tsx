"use client";

import { useInView, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef } from "react";

interface CountUpProps {
  to: number;
  from?: number;
  direction?: "up" | "down";
  delay?: number;
  duration?: number;
  className?: string;
  startWhen?: boolean;
  separator?: string;
  suffix?: string;
  onStart?: () => void;
  onEnd?: () => void;
}

export default function CountUp({
  to,
  from = 0,
  direction = "up",
  delay = 0,
  duration = 2,
  className = "",
  startWhen,
  separator = "",
  suffix = "",
  onStart,
  onEnd,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const startCounting = startWhen !== undefined ? startWhen : inView;
  const value = useMotionValue(from);

  const spring = useSpring(value, {
    stiffness: 100,
    damping: 30,
    mass: 1,
  });

  useEffect(() => {
    if (!startCounting) return;
    const timer = setTimeout(() => {
      onStart?.();
      value.set(direction === "up" ? to : from);
    }, delay);
    return () => clearTimeout(timer);
  }, [startCounting, to, from, direction, delay, value, onStart]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (latest) => {
      if (ref.current) {
        const num = Math.round(latest);
        const formatted = num.toLocaleString("en-US").replace(/,/g, separator);
        ref.current.textContent = formatted + suffix;
        if (latest === (direction === "up" ? to : from)) {
          onEnd?.();
        }
      }
    });
    return () => unsubscribe();
  }, [spring, to, from, direction, suffix, separator, onEnd]);

  return <span ref={ref} className={className} />;
}
