"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/hotelData";
import SectionHeader from "@/components/ui/SectionHeader";

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="py-20 bg-white border-t border-valmont-sand">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          title="Guest Information & Policies"
          description="Quick answers to the most common questions about stays, dining, parking, and events at The Valmont Hotel."
        />

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.question}
                className="border border-valmont-sand rounded-sm bg-valmont-cream/40 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-valmont-cream transition-colors"
                >
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-valmont-burgundy block mb-1">
                      {item.category}
                    </span>
                    <span className="font-serif text-lg sm:text-xl font-semibold text-valmont-charcoal">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-valmont-burgundy shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-valmont-slate leading-relaxed border-t border-valmont-sand/60">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
