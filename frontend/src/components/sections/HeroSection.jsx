"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/hotelData";
import Button from "@/components/ui/Button";
import BookingBar from "@/components/ui/BookingBar";

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const heroRef = useRef(null);
  const touchStartX = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      setActiveSlide((prev) =>
        diff > 0
          ? (prev + 1) % HERO_SLIDES.length
          : (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
      );
    }
    touchStartX.current = null;
  };

  const current = HERO_SLIDES[activeSlide];

  return (
    <section
      ref={heroRef}
      id="hero"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative min-h-[92vh] lg:min-h-screen flex flex-col justify-between pt-28 pb-28 lg:pb-14 overflow-hidden bg-valmont-charcoal"
    >
      {/* Pre-mounted Crossfading Slides for Instant Mobile & Desktop Auto-Play */}
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide;
          return (
            <motion.div
              key={slide.id}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive ? 1 : 1.06,
              }}
              transition={{ duration: 1.0, ease: "easeInOut" }}
              className="absolute inset-0 pointer-events-none"
              style={{ zIndex: isActive ? 1 : 0 }}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={idx === 0}
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/75" />
            </motion.div>
          );
        })}
      </motion.div>

      {/* Clean Title-Only Hero Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 flex-1 flex items-end lg:items-center justify-center lg:justify-start max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-8 pb-8 lg:py-12"
      >
        <div className="max-w-3xl text-center lg:text-left">
          <motion.h1
            key={`title-${current.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-serif text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-white uppercase lg:normal-case leading-[1.12] tracking-[0.06em] lg:tracking-tight"
          >
            {current.title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="hidden lg:flex mt-8 flex-wrap items-center gap-4"
          >
            <Link href="/rooms">
              <Button variant="gold" size="md">
                Explore Rooms & Suites
              </Button>
            </Link>
            <Link href="/gallery">
              <Button variant="outline-light" size="md">
                Visual Tour
              </Button>
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Slide Controls (Desktop) */}
      <div className="hidden lg:flex relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 mb-6 items-center justify-between">
        <div className="flex items-center gap-2.5">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`View slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeSlide
                  ? "w-10 bg-valmont-gold"
                  : "w-3 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setActiveSlide(
                (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
              )
            }
            aria-label="Previous slide"
            className="p-2.5 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-valmont-burgundy transition-colors border border-white/15"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
            }
            aria-label="Next slide"
            className="p-2.5 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-valmont-burgundy transition-colors border border-white/15"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Unified Floating Booking Bar (Desktop Only) */}
      <div className="hidden lg:block relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <BookingBar />
      </div>
    </section>
  );
}
