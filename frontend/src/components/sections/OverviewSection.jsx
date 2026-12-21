"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const SHOWCASE_SLIDES = [
  {
    id: "s1",
    image: "/images/building/building-day-1.jpeg",
    title: "Panoramic Highland Sanctuary",
  },
  {
    id: "s2",
    image: "/images/lobby/lobby-1.jpeg",
    title: "Crystal Chandelier Grand Lobby",
  },
  {
    id: "s3",
    image: "/images/suite/suite-1.jpeg",
    title: "Valmont Suite Mountain Balcony",
  },
  {
    id: "s4",
    image: "/images/rooftop/rooftop-1.jpeg",
    title: "360° Sky Terrace & Rooftop",
  },
  {
    id: "s5",
    image: "/images/restaurant/restaurant-1.jpeg",
    title: "Le Valmont All-Day Dining",
  },
  {
    id: "s6",
    image: "/images/ballroom/ballroom-1.jpeg",
    title: "Valmont Grand Ballroom",
  },
  {
    id: "s7",
    image: "/images/building/building-night.jpeg",
    title: "Illuminated Neoclassical Facade",
  },
];

export default function OverviewSection() {
  const [activeIndex, setActiveIndex] = useState(2);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const total = SHOWCASE_SLIDES.length;
  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const getOffset = (index) => {
    let diff = index - activeIndex;
    if (diff > Math.floor(total / 2)) diff -= total;
    if (diff < -Math.floor(total / 2)) diff += total;
    return diff;
  };

  return (
    <section
      id="overview"
      className="py-20 lg:py-24 bg-white overflow-hidden"
    >
      {/* Centered Editorial Copy (Crowne Plaza Style) */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-4 mb-14 lg:mb-16"
      >
        <p className="text-sm sm:text-base text-valmont-slate leading-relaxed">
          Rising gracefully against a dramatic highland mountain backdrop,{" "}
          <strong className="text-valmont-charcoal font-semibold">
            The Valmont Hotel
          </strong>{" "}
          blends timeless European neoclassical elegance with warm, attentive
          Indonesian hospitality. From crystal-lit marble arrival halls to
          panoramic mountain-view suites, every moment is crafted for refined
          rest.
        </p>
        <p className="text-sm sm:text-base text-valmont-slate leading-relaxed">
          For business meetings, conferences, and social celebrations, The
          Valmont Hotel features a pillarless Grand Ballroom, Le Valmont All-Day
          Dining, and a 360° Sky Terrace Rooftop supported by our dedicated
          24-hour Concierge.
        </p>
      </motion.div>

      {/* Staggered 5-Card Coverflow Slider */}
      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="relative h-[300px] sm:h-[380px] md:h-[430px] lg:h-[470px] flex items-center justify-center">
          {SHOWCASE_SLIDES.map((slide, idx) => {
            const offset = getOffset(idx);
            const absOffset = Math.abs(offset);

            if (absOffset > 2) return null;

            const styleMap = {
              0: {
                x: "0%",
                scale: 1,
                zIndex: 30,
                opacity: 1,
              },
              "-1": {
                x: "-72%",
                scale: 0.82,
                zIndex: 20,
                opacity: 0.95,
              },
              1: {
                x: "72%",
                scale: 0.82,
                zIndex: 20,
                opacity: 0.95,
              },
              "-2": {
                x: "-128%",
                scale: 0.64,
                zIndex: 10,
                opacity: 0.78,
              },
              2: {
                x: "128%",
                scale: 0.64,
                zIndex: 10,
                opacity: 0.78,
              },
            };

            const currentStyle = styleMap[String(offset)];

            return (
              <motion.button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                initial={false}
                animate={{
                  x: currentStyle.x,
                  scale: currentStyle.scale,
                  opacity: currentStyle.opacity,
                  zIndex: currentStyle.zIndex,
                }}
                whileHover={{
                  scale: offset === 0 ? 1.02 : currentStyle.scale + 0.04,
                }}
                transition={{
                  type: "spring",
                  stiffness: 210,
                  damping: 26,
                }}
                aria-label={slide.title}
                style={{ zIndex: currentStyle.zIndex }}
                className={`absolute w-[74%] sm:w-[54%] md:w-[44%] lg:w-[38%] aspect-[4/3] overflow-hidden shadow-luxury-lg focus:outline-none cursor-pointer ${
                  offset === 0
                    ? "ring-1 ring-black/10"
                    : "brightness-[0.92] hover:brightness-100"
                }`}
              >
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  sizes="(max-width: 768px) 75vw, 40vw"
                  className="object-cover"
                />
                {offset === 0 && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent px-5 py-4 text-left">
                    <p className="font-serif text-lg sm:text-xl font-medium text-white tracking-wide">
                      {slide.title}
                    </p>
                  </div>
                )}
              </motion.button>
            );
          })}

          {/* Left / Right Circular Controls */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous highlight"
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/55 hover:bg-valmont-burgundy text-white flex items-center justify-center backdrop-blur-sm transition-colors shadow-lg cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next highlight"
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/55 hover:bg-valmont-burgundy text-white flex items-center justify-center backdrop-blur-sm transition-colors shadow-lg cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Interactive Slide Dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {SHOWCASE_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to ${slide.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? "w-8 bg-valmont-burgundy"
                  : "w-2 bg-valmont-sand hover:bg-valmont-gold"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
