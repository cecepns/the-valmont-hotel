"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Maximize2,
  Users,
  BedDouble,
  Eye,
  ChevronLeft,
  ChevronRight,
  Check,
} from "lucide-react";
import { useHotelContent } from "@/hooks/useHotelContent";
import { formatIDR } from "@/utils/formatters";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

function RoomCard({ room, onViewDetail, onBookRoom }) {
  const [imgIdx, setImgIdx] = useState(0);

  const prevImage = (e) => {
    e.stopPropagation();
    setImgIdx((prev) => (prev - 1 + room.images.length) % room.images.length);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setImgIdx((prev) => (prev + 1) % room.images.length);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="group bg-white rounded-sm overflow-hidden border border-valmont-sand shadow-sm hover:shadow-luxury transition-all duration-500 flex flex-col"
    >
      {/* Interactive Room Image Carousel */}
      <div className="relative aspect-[16/11] overflow-hidden bg-valmont-charcoal">
        <Image
          src={room.images[imgIdx]}
          alt={`${room.name} - photo ${imgIdx + 1}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        <span className="absolute top-4 left-4 px-3 py-1 bg-valmont-burgundy text-white text-[10px] font-semibold uppercase tracking-[0.22em] rounded-sm shadow">
          {room.badge}
        </span>

        {/* Image Switcher Controls */}
        <button
          type="button"
          onClick={prevImage}
          aria-label="Previous room photo"
          className="absolute left-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/45 text-white hover:bg-valmont-burgundy opacity-0 group-hover:opacity-100 transition-all"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={nextImage}
          aria-label="Next room photo"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/45 text-white hover:bg-valmont-burgundy opacity-0 group-hover:opacity-100 transition-all"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {room.images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setImgIdx(i)}
              aria-label={`Photo ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === imgIdx ? "w-5 bg-valmont-gold" : "w-1.5 bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Room Content */}
      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-baseline justify-between gap-2 mb-2">
            <h3 className="font-serif text-2xl font-semibold text-valmont-charcoal">
              {room.name}
            </h3>
            <span className="text-xs font-medium text-valmont-slate shrink-0">
              {room.size}
            </span>
          </div>

          <p className="text-sm text-valmont-slate leading-relaxed mb-4">
            {room.shortDescription}
          </p>

          {/* Specs */}
          <div className="grid grid-cols-2 gap-2.5 py-3.5 border-y border-valmont-sand text-xs text-valmont-slate">
            <span className="flex items-center gap-2">
              <BedDouble className="w-4 h-4 text-valmont-burgundy shrink-0" />
              <span className="truncate">{room.bedType}</span>
            </span>
            <span className="flex items-center gap-2">
              <Users className="w-4 h-4 text-valmont-burgundy shrink-0" />
              Up to {room.maxGuests} Guests
            </span>
            <span className="flex items-center gap-2 col-span-2">
              <Maximize2 className="w-4 h-4 text-valmont-burgundy shrink-0" />
              {room.view}
            </span>
          </div>

          {/* Quick Perks */}
          <ul className="mt-4 space-y-1.5">
            {room.amenities.slice(0, 3).map((perk) => (
              <li
                key={perk}
                className="flex items-center gap-2 text-xs text-valmont-slate"
              >
                <Check className="w-3.5 h-3.5 text-valmont-gold shrink-0" />
                {perk}
              </li>
            ))}
          </ul>
        </div>

        {/* Price + Actions */}
        <div className="mt-6 pt-4 border-t border-valmont-sand">
          <div className="flex items-end justify-between mb-4">
            <div>
              <p className="text-[11px] text-valmont-slate line-through">
                {formatIDR(room.originalPrice)}
              </p>
              <p className="font-serif text-2xl font-bold text-valmont-burgundy">
                {formatIDR(room.pricePerNight)}
                <span className="font-sans text-xs font-normal text-valmont-slate">
                  {" "}
                  / night
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => onViewDetail(room)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-valmont-charcoal hover:text-valmont-burgundy transition-colors"
            >
              <Eye className="w-4 h-4" />
              Details
            </button>
          </div>

          <Button
            variant="primary"
            className="w-full"
            onClick={() => onBookRoom(room.id)}
          >
            Book This Room
          </Button>
        </div>
      </div>
    </motion.article>
  );
}

export default function RoomsSection({ onViewDetail, onBookRoom }) {
  const { rooms } = useHotelContent();
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", "Rooms", "Deluxe", "Suites"];

  const filteredRooms =
    activeCategory === "All"
      ? rooms
      : rooms.filter((r) => r.category === activeCategory);

  return (
    <section id="rooms" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="ACCOMMODATIONS"
          title="Refined Rooms & Signature Suites"
          description="Thoughtfully appointed rooms combining classical French detailing, plush bedding, marble rain-shower bathrooms, and serene highland views."
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] rounded-sm transition-all ${
                activeCategory === cat
                  ? "bg-valmont-burgundy text-white shadow-sm"
                  : "bg-valmont-cream text-valmont-slate hover:bg-valmont-sand hover:text-valmont-charcoal"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              onViewDetail={onViewDetail}
              onBookRoom={onBookRoom}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
