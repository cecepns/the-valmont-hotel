"use client";

import { ArrowUp, CalendarCheck } from "lucide-react";
import { useScrollPosition } from "@/hooks/useScrollPosition";

export default function FloatingConcierge({ onBookNow }) {
  const { isScrolled } = useScrollPosition(450);

  if (!isScrolled) return null;

  return (
    <div className="fixed bottom-24 right-4 lg:bottom-6 lg:right-5 z-30 flex flex-col items-end gap-2.5">
      <button
        type="button"
        onClick={onBookNow}
        className="flex items-center gap-2 px-4 py-3 rounded-full bg-valmont-burgundy text-white text-xs font-semibold uppercase tracking-widest shadow-luxury-lg hover:bg-valmont-burgundy-dark transition-all"
      >
        <CalendarCheck className="w-4 h-4 text-valmont-gold-light" />
        <span className="hidden sm:inline">Book Stay</span>
      </button>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className="p-3 rounded-full bg-valmont-charcoal/90 text-white hover:bg-valmont-gold hover:text-valmont-charcoal shadow-lg transition-all"
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </div>
  );
}
