"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Users, UtensilsCrossed, CheckCircle2 } from "lucide-react";
import { DINING_VENUES } from "@/data/hotelData";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

export default function DiningSection({ onReserveTable }) {
  const [selectedVenueIdx, setSelectedVenueIdx] = useState(0);
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);

  const venue = DINING_VENUES[selectedVenueIdx];

  const handleVenueChange = (idx) => {
    setSelectedVenueIdx(idx);
    setSelectedPhotoIdx(0);
  };

  return (
    <section id="dining" className="py-20 lg:py-28 bg-valmont-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="CULINARY & SKY LOUNGE"
          title="Elevated Dining & Rooftop Horizon"
          description="Savor artisanal breakfast buffets, international cuisine, and golden-hour refreshments overlooking the mountain peaks."
          light
        />

        {/* Venue Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {DINING_VENUES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleVenueChange(idx)}
              className={`px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] rounded-sm border transition-all ${
                idx === selectedVenueIdx
                  ? "bg-valmont-gold text-valmont-charcoal border-valmont-gold shadow-lg"
                  : "border-white/20 text-white/75 hover:border-valmont-gold hover:text-white"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={venue.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            {/* Interactive Photo Showcase */}
            <div className="lg:col-span-7 space-y-3">
              <div className="relative aspect-[16/10] rounded-sm overflow-hidden shadow-luxury-lg border border-white/10">
                <Image
                  src={venue.images[selectedPhotoIdx]}
                  alt={venue.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-3">
                {venue.images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setSelectedPhotoIdx(idx)}
                    className={`relative aspect-[16/10] rounded-sm overflow-hidden border-2 transition-all ${
                      idx === selectedPhotoIdx
                        ? "border-valmont-gold opacity-100"
                        : "border-transparent opacity-60 hover:opacity-90"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${venue.name} view ${idx + 1}`}
                      fill
                      sizes="15vw"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Venue Details */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-valmont-gold-light mb-2">
                  {venue.subtitle}
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-white">
                  {venue.name}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                {venue.description}
              </p>

              <div className="grid grid-cols-3 gap-3 py-4 border-y border-white/15 text-xs">
                <div>
                  <span className="flex items-center gap-1.5 text-valmont-gold-light mb-1">
                    <Clock className="w-3.5 h-3.5" /> Hours
                  </span>
                  <p className="text-white/90 font-medium">{venue.hours}</p>
                </div>
                <div>
                  <span className="flex items-center gap-1.5 text-valmont-gold-light mb-1">
                    <Users className="w-3.5 h-3.5" /> Seating
                  </span>
                  <p className="text-white/90 font-medium">{venue.capacity}</p>
                </div>
                <div>
                  <span className="flex items-center gap-1.5 text-valmont-gold-light mb-1">
                    <UtensilsCrossed className="w-3.5 h-3.5" /> Attire
                  </span>
                  <p className="text-white/90 font-medium">{venue.dressCode}</p>
                </div>
              </div>

              <ul className="space-y-2.5">
                {venue.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-white/85"
                  >
                    <CheckCircle2 className="w-4 h-4 text-valmont-gold shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Button
                  variant="gold"
                  onClick={() => onReserveTable(venue.name)}
                >
                  Reserve a Table
                </Button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
