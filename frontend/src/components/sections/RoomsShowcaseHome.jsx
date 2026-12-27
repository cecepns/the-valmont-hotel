"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, Users, BedDouble, Sparkles } from "lucide-react";
import { useHotelContent } from "@/hooks/useHotelContent";
import SectionHeader from "@/components/ui/SectionHeader";

export default function RoomsShowcaseHome({ onViewDetail }) {
  const { rooms } = useHotelContent();
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const isHovering = hoveredIdx !== null;
  const activeRoom = isHovering ? rooms[hoveredIdx] : null;

  return (
    <section id="rooms" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="MORE THAN A STAY"
          title="Refined Rooms & Signature Suites"
          description="Explore our signature accommodations crafted with neoclassical elegance, plush comfort, and serene highland views."
        />

        {/* Mobile & Tablet (< lg): Horizontal Swipeable Carousel with Peek */}
        <div className="lg:hidden -mx-4 px-4 overflow-x-auto snap-x snap-mandatory flex gap-4 pb-4 no-scrollbar">
          {rooms.map((room) => (
            <div
              key={room.id}
              onClick={() => onViewDetail(room)}
              className="relative w-[82vw] sm:w-[62vw] shrink-0 snap-center aspect-[3/4] overflow-hidden shadow-luxury cursor-pointer group"
            >
              <Image
                src={room.images[0]}
                alt={room.name}
                fill
                sizes="85vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/15 to-black/75" />

              {/* Signature Top Vertical Accent Line + Centered Title */}
              <div className="relative z-10 flex flex-col items-center pt-0 px-5 text-center">
                <div className="w-[1.5px] h-10 bg-white/75 mb-4" />
                <h3 className="font-serif text-2xl font-medium uppercase tracking-[0.14em] text-white">
                  {room.name}
                </h3>
              </div>

              {/* Bottom Info & Tap CTA */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-5 flex flex-col items-center gap-3">
                <div className="flex flex-wrap justify-center gap-1.5">
                  <span className="px-2.5 py-1 rounded-sm bg-black/45 backdrop-blur-md border border-white/20 text-white text-[11px]">
                    {room.size}
                  </span>
                  <span className="px-2.5 py-1 rounded-sm bg-black/45 backdrop-blur-md border border-white/20 text-white text-[11px]">
                    Up to {room.maxGuests} guests
                  </span>
                </div>
                <span className="px-6 py-2 border border-white/80 bg-black/25 backdrop-blur-sm text-white text-[11px] font-semibold uppercase tracking-[0.2em]">
                  View Detail
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop (>= lg): 3-Column Spaced Cards -> Seamless Full-Bleed on Hover */}
        <div
          className={`hidden lg:block relative overflow-hidden h-[580px] transition-colors duration-500 ${
            isHovering ? "bg-valmont-charcoal" : "bg-white"
          }`}
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <AnimatePresence mode="sync">
            {activeRoom && (
              <motion.div
                key={activeRoom.id}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute inset-0 z-10 pointer-events-none"
              >
                <Image
                  src={activeRoom.images[0]}
                  alt={activeRoom.name}
                  fill
                  sizes="100vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-black/60" />
              </motion.div>
            )}
          </AnimatePresence>

          <div
            className={`relative z-20 grid grid-cols-3 h-[580px] transition-all duration-500 ${
              isHovering ? "gap-0" : "gap-6"
            }`}
          >
            {rooms.map((room, idx) => {
              const isHovered = hoveredIdx === idx;
              const isOtherHovered = isHovering && !isHovered;

              return (
                <div
                  key={room.id}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onClick={() => onViewDetail(room)}
                  className={`relative flex flex-col justify-between p-10 h-full transition-all duration-500 cursor-pointer overflow-hidden ${
                    isHovering
                      ? "border-r last:border-r-0 border-white/45"
                      : ""
                  } ${isOtherHovered ? "bg-black/35" : ""}`}
                >
                  <div
                    className={`absolute inset-0 -z-10 transition-opacity duration-500 ${
                      isHovering ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    <Image
                      src={room.images[0]}
                      alt={room.name}
                      fill
                      sizes="33vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/50" />
                  </div>

                  <div
                    className={`relative z-10 transition-all duration-300 ${
                      isHovering ? "text-left" : "text-center"
                    }`}
                  >
                    <h3
                      className={`font-serif text-[26px] font-medium uppercase tracking-[0.12em] transition-all duration-400 ${
                        isOtherHovered
                          ? "text-white/55"
                          : "text-white drop-shadow-sm"
                      }`}
                    >
                      {room.name}
                    </h3>

                    <div
                      className={`mt-5 flex flex-wrap justify-start gap-2.5 transition-all duration-400 ${
                        isHovered
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-3 pointer-events-none"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-black/45 backdrop-blur-md border border-white/20 text-white text-xs">
                        <Maximize2 className="w-3.5 h-3.5 text-valmont-gold-light" />
                        {room.size}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-black/45 backdrop-blur-md border border-white/20 text-white text-xs">
                        <Users className="w-3.5 h-3.5 text-valmont-gold-light" />
                        Up to {room.maxGuests} guests
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-black/45 backdrop-blur-md border border-white/20 text-white text-xs">
                        <BedDouble className="w-3.5 h-3.5 text-valmont-gold-light" />
                        {room.bedType}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-black/45 backdrop-blur-md border border-white/20 text-white text-xs">
                        <Sparkles className="w-3.5 h-3.5 text-valmont-gold-light" />
                        Non-smoking
                      </span>
                    </div>
                  </div>

                  <div
                    className={`relative z-10 flex justify-start pt-8 transition-all duration-400 ${
                      isHovered
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4 pointer-events-none"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onViewDetail(room);
                      }}
                      className="px-7 py-2.5 border border-white bg-black/25 backdrop-blur-sm text-white text-xs font-semibold uppercase tracking-[0.22em] hover:bg-white hover:text-valmont-charcoal transition-all duration-300 cursor-pointer"
                    >
                      View Detail
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
