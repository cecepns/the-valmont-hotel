"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const JOURNEYS = [
  {
    id: "heritage",
    title: "ARCHITECTURAL HERITAGE",
    description:
      "Immerse yourself in timeless neoclassical grandeur—crystal-lit arrival halls, sculpted marble columns, and warm hospitality crafted to create unforgettable moments.",
    image: "/images/lobby/lobby-1.jpeg",
    video: "/videos/clip-lobby.mp4",
    href: "/facilities",
  },
  {
    id: "highland",
    title: "HIGHLAND HORIZONS",
    description:
      "Wake up to crisp mountain air and sweeping panoramic vistas from our signature Valmont Suite balconies and 360° Sky Terrace Rooftop.",
    image: "/images/rooftop/rooftop-1.jpeg",
    video: "/videos/clip-rooftop.mp4",
    href: "/rooms",
  },
  {
    id: "culinary",
    title: "CULINARY ARTISTRY",
    description:
      "Savor artisanal breakfast buffets, authentic local highland specialties, and refined continental classics inside Le Valmont All-Day Dining.",
    image: "/images/restaurant/restaurant-1.jpeg",
    video: "/videos/clip-dining.mp4",
    href: "/dining",
  },
  {
    id: "suites",
    title: "VALMONT SUITE RETREAT",
    description:
      "Unwind in our signature 52 m² suite featuring wrought-iron French balconies opening directly to iconic mountain panoramas.",
    image: "/images/suite/suite-1.jpeg",
    video: "/videos/clip-suite.mp4",
    href: "/rooms",
  },
];

export default function JourneysSpotlightSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const total = JOURNEYS.length;

  const prev = () => setActiveIdx((i) => (i - 1 + total) % total);
  const next = () => setActiveIdx((i) => (i + 1) % total);

  const getOffset = (idx) => {
    let diff = idx - activeIdx;
    if (diff > Math.floor(total / 2)) diff -= total;
    if (diff < -Math.floor(total / 2)) diff += total;
    return diff;
  };

  return (
    <>
      {/* 1. True Horizontal Sliding Peek Carousel with Dynamic Video Content */}
      <section className="py-20 lg:py-24 bg-white overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium uppercase tracking-[0.06em] text-valmont-burgundy">
            A Sanctuary Where Journeys Begin
          </h2>
          <p className="mt-3 text-sm sm:text-base text-valmont-slate">
            The Valmont Hotel invites you to experience not just a stay — but a
            refined highland journey.
          </p>
        </div>

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-0">
          {/* Sliding Track Container */}
          <div className="relative h-[470px] sm:h-[510px] lg:h-[580px] flex items-start justify-center overflow-hidden">
            {JOURNEYS.map((item, idx) => {
              const offset = getOffset(idx);
              const isCenter = offset === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={false}
                  animate={{
                    x: `${offset * 104}%`,
                    opacity: Math.abs(offset) <= 1 ? (isCenter ? 1 : 0.72) : 0,
                    scale: isCenter ? 1 : 0.96,
                    zIndex: isCenter ? 20 : 10,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 210,
                    damping: 26,
                  }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.15}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -50) next();
                    else if (info.offset.x > 50) prev();
                  }}
                  onClick={() => !isCenter && setActiveIdx(idx)}
                  className={`absolute top-0 w-[92%] sm:w-[74%] lg:w-[68%] ${
                    isCenter ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"
                  }`}
                >
                  <div className="relative w-full h-[280px] sm:h-[360px] lg:h-[440px] overflow-hidden shadow-luxury bg-valmont-charcoal">
                    {isCenter ? (
                      <video
                        key={item.video}
                        autoPlay
                        muted
                        loop
                        playsInline
                        poster={item.image}
                        className="w-full h-full object-cover pointer-events-none"
                      >
                        <source src={item.video} type="video/mp4" />
                      </video>
                    ) : (
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 92vw, 70vw"
                        className="object-cover pointer-events-none"
                      />
                    )}
                  </div>

                  {/* Caption + EXPLORE CTA */}
                  <div
                    className={`mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-opacity duration-300 ${
                      isCenter ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                  >
                    <div className="max-w-2xl">
                      <h3 className="font-serif text-xl sm:text-2xl font-medium uppercase tracking-[0.08em] text-valmont-burgundy">
                        {item.title}
                      </h3>
                      <p className="text-sm text-valmont-slate leading-relaxed mt-1.5 line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <Link
                      href={item.href}
                      className="inline-flex items-center justify-center px-7 py-2.5 border border-valmont-charcoal text-valmont-charcoal text-xs font-semibold uppercase tracking-[0.2em] hover:bg-valmont-burgundy hover:border-valmont-burgundy hover:text-white transition-colors shrink-0 self-start sm:self-center"
                    >
                      Explore
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Left / Right Circular Navigation Arrows */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous journey"
            className="absolute left-3 sm:left-6 top-[140px] sm:top-[180px] lg:top-[220px] -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/60 hover:bg-valmont-burgundy text-white flex items-center justify-center backdrop-blur-sm transition-colors shadow-lg cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next journey"
            className="absolute right-3 sm:right-6 top-[140px] sm:top-[180px] lg:top-[220px] -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/60 hover:bg-valmont-burgundy text-white flex items-center justify-center backdrop-blur-sm transition-colors shadow-lg cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* 2. Single Full-Bleed Drone Video Background Story Section */}
      <section className="relative min-h-[540px] lg:min-h-[620px] flex items-center overflow-hidden bg-valmont-charcoal">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/images/building/building-day-1.jpeg"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        >
          <source src="/videos/clip-drone-exterior.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/55 to-black/85" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-12 py-16 flex justify-end">
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="w-full lg:w-1/2 text-white space-y-5"
          >
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium uppercase tracking-[0.06em] leading-tight">
              Discover The
              <br />
              Highland Sanctuary
            </h2>

            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              Journey beyond the ordinary and uncover the serene beauty of our
              highland skyline. Wake up to misty mountain peaks from private
              wrought-iron balconies, stroll through crystal-lit marble halls,
              and unwind above the city at golden hour.
            </p>

            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              Whether you are seeking an intimate romantic escape, a refined
              family holiday, or an inspiring setting for executive gatherings,
              experience it all at The Valmont Hotel—your premier sanctuary in
              the heart of the highlands.
            </p>

            <p className="text-sm text-valmont-gold-light font-medium tracking-wide">
              From Timeless Architecture to Panoramic Horizons — Your Stay
              Starts Here.
            </p>

            <div className="pt-2">
              <Link
                href="/facilities"
                className="inline-flex items-center justify-center px-8 py-3 border border-white text-white text-xs font-semibold uppercase tracking-[0.22em] hover:bg-white hover:text-valmont-charcoal transition-all duration-300"
              >
                Explore
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
