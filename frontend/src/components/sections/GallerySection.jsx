"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/hotelData";
import SectionHeader from "@/components/ui/SectionHeader";
import Lightbox from "@/components/ui/Lightbox";

const CATEGORIES = [
  "All",
  "Exterior",
  "Lobby",
  "Rooms",
  "Dining",
  "Rooftop",
  "Ballroom",
  "Facilities",
];

export default function GallerySection() {
  const [activeCat, setActiveCat] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeCat === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCat);
  }, [activeCat]);

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-valmont-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="VISUAL TOUR"
          title="Inside The Valmont Hotel"
          description="Explore our neoclassical facade, luminous marble lobby, panoramic mountain suites, dining spaces, and grand ballroom."
        />

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] rounded-sm transition-all cursor-pointer ${
                activeCat === cat
                  ? "bg-valmont-burgundy text-white shadow-sm"
                  : "bg-white text-valmont-slate border border-valmont-sand hover:border-valmont-burgundy hover:text-valmont-burgundy"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Responsive Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.3) }}
              onClick={() => setLightboxIdx(idx)}
              className="group relative aspect-[16/11] rounded-sm overflow-hidden shadow-luxury hover:shadow-luxury-lg ring-1 ring-white/15 text-left focus:outline-none focus:ring-2 focus:ring-valmont-gold cursor-pointer"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
              <div className="absolute top-3 right-3 p-2 rounded-full bg-white/15 backdrop-blur-sm text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-4 h-4" />
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-[10px] uppercase tracking-[0.25em] text-valmont-gold-light">
                  {item.category}
                </p>
                <p className="font-serif text-lg font-semibold leading-snug mt-0.5">
                  {item.title}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <Lightbox
        items={filteredItems}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(newIdx) => setLightboxIdx(newIdx)}
      />
    </section>
  );
}
