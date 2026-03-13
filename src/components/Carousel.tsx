"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, PanInfo, useMotionValue, animate } from "motion/react";
import type { ReactNode } from "react";

export interface CarouselItem {
  title: string;
  description: string;
  id: number;
  icon: ReactNode;
  subtitle?: string;
}

export interface CarouselProps {
  items?: CarouselItem[];
  baseWidth?: number;
  autoplay?: boolean;
  autoplayDelay?: number;
  pauseOnHover?: boolean;
  loop?: boolean;
  round?: boolean;
  variant?: "default" | "testimonial";
}

function CarouselCard({
  item,
  baseWidth,
  round,
  variant,
}: {
  item: CarouselItem;
  baseWidth: number;
  round: boolean;
  variant: "default" | "testimonial";
}) {
  if (variant === "testimonial") {
    return (
      <motion.div
        className="flex h-full flex-shrink-0 flex-col rounded-xl bg-white p-6 sm:p-8 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.08)] border border-slate-200/60"
        style={{ width: baseWidth, borderRadius: round ? "1rem" : "0.75rem" }}
        whileHover={{ y: -2 }}
      >
        <p className="mb-4 text-amber-500 text-lg" aria-hidden>★★★★★</p>
        <blockquote className="mb-6 flex-1 text-slate-700 text-[15px] leading-relaxed">
          &ldquo;{item.description}&rdquo;
        </blockquote>
        <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-blue/90 text-sm font-semibold text-white">
            {item.icon}
          </div>
          <div>
            <p className="font-semibold text-slate-900">{item.title}</p>
            {item.subtitle && <p className="text-sm text-slate-500">{item.subtitle}</p>}
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="flex-shrink-0 bg-white p-6 shadow-sm"
      style={{ width: baseWidth, borderRadius: round ? "1rem" : "0.5rem", border: "1px solid rgb(241 245 249)" }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary-blue/10 text-primary-blue">
        {item.icon}
      </div>
      <h3 className="mb-2 font-semibold text-slate-900">{item.title}</h3>
      <p className="text-sm text-slate-600">{item.description}</p>
    </motion.div>
  );
}

const defaultItems: CarouselItem[] = [
  {
    id: 1,
    title: "Item 1",
    description: "Default carousel item",
    icon: <span className="text-2xl">★</span>,
  },
];

export default function Carousel({
  items = defaultItems,
  baseWidth = 300,
  autoplay = false,
  autoplayDelay = 3000,
  pauseOnHover = false,
  loop = true,
  round = false,
  variant = "default",
}: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  const itemCount = items.length;
  const maxIndex = itemCount - 1;
  const gap = 24;

  const constraint = useMemo(() => {
    const totalScroll = (itemCount - 1) * (baseWidth + gap);
    return { left: -Math.max(0, totalScroll), right: 0 };
  }, [itemCount, baseWidth, gap]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = baseWidth * 0.2;
    const velocity = info.velocity.x;
    let nextIndex = currentIndex;

    if (velocity < -100) {
      nextIndex = loop ? (currentIndex + 1) % itemCount : Math.min(currentIndex + 1, maxIndex);
    } else if (velocity > 100) {
      nextIndex = loop ? (currentIndex - 1 + itemCount) % itemCount : Math.max(currentIndex - 1, 0);
    } else if (info.offset.x < -threshold) {
      nextIndex = loop ? (currentIndex + 1) % itemCount : Math.min(currentIndex + 1, maxIndex);
    } else if (info.offset.x > threshold) {
      nextIndex = loop ? (currentIndex - 1 + itemCount) % itemCount : Math.max(currentIndex - 1, 0);
    }

    setCurrentIndex(nextIndex);
    const newX = -(nextIndex * (baseWidth + gap));
    animate(x, newX, { type: "spring", stiffness: 300, damping: 30 });
  };

  useEffect(() => {
    if (!autoplay || isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (loop ? (prev + 1) % itemCount : Math.min(prev + 1, maxIndex)));
    }, autoplayDelay);
    return () => clearInterval(interval);
  }, [autoplay, autoplayDelay, loop, itemCount, maxIndex, isPaused]);

  useEffect(() => {
    const newX = -(currentIndex * (baseWidth + gap));
    animate(x, newX, { type: "spring", stiffness: 300, damping: 30 });
  }, [currentIndex, baseWidth, gap]);

  return (
    <div
      className="relative w-full overflow-hidden"
      onMouseEnter={() => pauseOnHover && setIsPaused(true)}
      onMouseLeave={() => pauseOnHover && setIsPaused(false)}
    >
      <motion.div
        ref={containerRef}
        className="flex cursor-grab active:cursor-grabbing"
        style={{
          x,
          gap: `${gap}px`,
          paddingLeft: "1rem",
        }}
        drag="x"
        dragConstraints={constraint}
        dragElastic={loop ? 0.2 : 0}
        onDragEnd={handleDragEnd}
        whileTap={{ cursor: "grabbing" }}
      >
        {items.map((item) => (
          <CarouselCard
            key={item.id}
            item={item}
            baseWidth={baseWidth}
            round={round}
            variant={variant}
          />
        ))}
      </motion.div>

      {/* Dots indicator */}
      <div className="mt-6 flex justify-center gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-2 w-2 rounded-full transition-colors ${
              i === currentIndex ? "bg-primary-orange" : "bg-slate-300 hover:bg-slate-400"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
