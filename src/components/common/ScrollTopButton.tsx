"use client";

import { FaArrowUp } from "react-icons/fa";
import { useScrollToTop } from "@/hooks/useScrollToTop";

export function ScrollTopButton() {
  const { showScrollTop, scrollToTop } = useScrollToTop();
  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 p-3 rounded-full bg-theme-bg-light dark:bg-white/10 text-theme-text-light dark:text-theme-text-dark hover:bg-gray-200 dark:hover:bg-white/20 shadow-lg transition-all scale-90 z-50 ${
        showScrollTop
          ? "opacity-70 translate-y-0"
          : "opacity-0 translate-y-20 pointer-events-none"
      }`}
      aria-label="Scroll to top"
    >
      <FaArrowUp size={16} aria-hidden="true" />
    </button>
  );
}
