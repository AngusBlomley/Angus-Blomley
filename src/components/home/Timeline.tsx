"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The line the experience entries hang from. It fills from the top as the
 * page scrolls, and each entry's dot lights up when the line reaches it.
 * Without JavaScript, or with reduced motion, the line and dots are simply
 * all drawn in.
 */
export function Timeline({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      // The line's tip sits a little below the middle of the screen.
      const tip = window.innerHeight * 0.6;
      const rect = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (tip - rect.top) / rect.height));
      el.style.setProperty("--timeline-progress", String(progress));
      el.querySelectorAll("[data-timeline-dot]").forEach((dot) => {
        dot.toggleAttribute("data-inactive", dot.getBoundingClientRect().top > tip);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ol ref={ref} className="relative list-none space-y-20 max-md:space-y-14">
      <span
        aria-hidden="true"
        className="absolute left-[13px] lg:left-[21px] top-2 bottom-0 w-0.5 rounded-full bg-black/10 dark:bg-white/10"
      />
      <span
        aria-hidden="true"
        className="absolute left-[13px] lg:left-[21px] top-2 bottom-0 w-0.5 rounded-full bg-theme-text-light dark:bg-theme-text-dark origin-top"
        style={{ transform: "scaleY(var(--timeline-progress, 1))" }}
      />
      {children}
    </ol>
  );
}
