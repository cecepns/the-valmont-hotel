"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FACILITIES_DATA } from "@/data/hotelData";
import SectionHeader from "@/components/ui/SectionHeader";

export default function FacilitiesSection() {
  return (
    <section id="facilities" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="HOTEL FACILITIES"
          title="Thoughtful Amenities for Effortless Stays"
          description="From our crystal-lit lobby and marble rain-shower suites to secure underground parking, every detail is engineered for comfort."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {FACILITIES_DATA.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group relative overflow-hidden rounded-sm bg-valmont-cream border border-valmont-sand shadow-sm hover:shadow-luxury transition-all duration-500"
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 px-2.5 py-1 bg-white/90 text-valmont-burgundy text-[10px] font-semibold uppercase tracking-[0.2em] rounded-sm">
                  {item.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-valmont-charcoal group-hover:text-valmont-burgundy transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-valmont-slate leading-relaxed mt-2">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
