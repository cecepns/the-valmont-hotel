"use client";

import { useState } from "react";
import Image from "next/image";
import { Users, Maximize, Sparkles, ArrowRight } from "lucide-react";
import { EVENT_SPACES } from "@/data/hotelData";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

export default function MeetingsEventsSection({ onRequestProposal }) {
  const [activeLayoutIdx, setActiveLayoutIdx] = useState(0);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const selectedLayout = EVENT_SPACES.layouts[activeLayoutIdx];

  return (
    <section id="events" className="py-20 lg:py-28 bg-valmont-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="MEETINGS & CELEBRATIONS"
          title={EVENT_SPACES.title}
          description={EVENT_SPACES.description}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white p-6 sm:p-8 lg:p-10 rounded-sm shadow-luxury border border-valmont-sand">
          {/* Left: Interactive Seating Configurator */}
          <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
            <div className="flex items-center gap-6 pb-5 border-b border-valmont-sand">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-valmont-slate flex items-center gap-1.5">
                  <Maximize className="w-3.5 h-3.5 text-valmont-burgundy" />
                  Total Area
                </span>
                <p className="font-serif text-2xl font-bold text-valmont-charcoal mt-1">
                  {EVENT_SPACES.area}
                </p>
              </div>
              <div className="h-10 w-[1px] bg-valmont-sand" />
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-valmont-slate flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-valmont-burgundy" />
                  Ceiling Height
                </span>
                <p className="font-serif text-2xl font-bold text-valmont-charcoal mt-1">
                  {EVENT_SPACES.ceilingHeight}
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-valmont-burgundy mb-3">
                Select Seating Configuration
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {EVENT_SPACES.layouts.map((layout, idx) => (
                  <button
                    key={layout.name}
                    type="button"
                    onClick={() => setActiveLayoutIdx(idx)}
                    className={`p-3.5 text-left rounded-sm border transition-all ${
                      idx === activeLayoutIdx
                        ? "bg-valmont-burgundy text-white border-valmont-burgundy shadow-md"
                        : "bg-valmont-cream/60 text-valmont-charcoal border-valmont-sand hover:border-valmont-burgundy/50"
                    }`}
                  >
                    <p className="font-serif text-lg font-semibold">
                      {layout.name}
                    </p>
                    <p
                      className={`text-xs flex items-center gap-1 mt-0.5 ${
                        idx === activeLayoutIdx
                          ? "text-valmont-gold-light"
                          : "text-valmont-slate"
                      }`}
                    >
                      <Users className="w-3.5 h-3.5" /> Up to {layout.capacity}{" "}
                      guests
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 bg-valmont-cream rounded-sm border-l-4 border-valmont-gold">
              <p className="text-xs uppercase tracking-widest text-valmont-slate">
                Ideal For ({selectedLayout.name} Style)
              </p>
              <p className="text-sm font-medium text-valmont-charcoal mt-1">
                {selectedLayout.idealFor} — Capacity up to{" "}
                <strong>{selectedLayout.capacity} guests</strong> with full
                banquet catering & AV support.
              </p>
            </div>

            <Button
              variant="primary"
              className="w-full sm:w-auto"
              onClick={() =>
                onRequestProposal(
                  `${EVENT_SPACES.title} (${selectedLayout.name} Setup)`
                )
              }
            >
              Request Event Proposal
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Right: Ballroom Gallery */}
          <div className="lg:col-span-7 space-y-3 order-1 lg:order-2">
            <div className="relative aspect-[16/10] rounded-sm overflow-hidden shadow-md">
              <Image
                src={EVENT_SPACES.images[activeImageIdx]}
                alt={EVENT_SPACES.title}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {EVENT_SPACES.images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative aspect-[16/10] rounded-sm overflow-hidden border-2 transition-all ${
                    idx === activeImageIdx
                      ? "border-valmont-burgundy opacity-100"
                      : "border-transparent opacity-65 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`Ballroom angle ${idx + 1}`}
                    fill
                    sizes="15vw"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
