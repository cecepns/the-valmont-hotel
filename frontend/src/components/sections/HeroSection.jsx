"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import Button from "@/components/ui/Button";
import BookingBar from "@/components/ui/BookingBar";

export default function HeroSection() {
  const { t } = useLanguage();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[92vh] lg:min-h-screen flex flex-col justify-between pt-28 pb-28 lg:pb-14 overflow-hidden bg-valmont-charcoal"
    >
      {/* Full-Bleed Looping 1080p Hero Video */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/building/building-day-1.jpeg"
          className="w-full h-full object-cover scale-[1.03]"
        >
          <source
            src="/videos/valmont-hero-clipped.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/75" />
      </motion.div>

      {/* Clean Title-Only Hero Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 flex-1 flex items-end lg:items-center justify-center lg:justify-start max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-8 pb-8 lg:py-12"
      >
        <div className="max-w-3xl text-center lg:text-left">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-white uppercase lg:normal-case leading-[1.12] tracking-[0.06em] lg:tracking-tight drop-shadow-md"
          >
            {t.hero.title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="hidden lg:flex mt-8 flex-wrap items-center gap-4"
          >
            <Link href="/rooms">
              <Button variant="gold" size="md">
                {t.hero.exploreRooms}
              </Button>
            </Link>
            <Link href="/gallery">
              <Button variant="outline-light" size="md">
                {t.hero.visualTour}
              </Button>
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Unified Floating Booking Bar (Desktop Only) */}
      <div className="hidden lg:block relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <BookingBar />
      </div>
    </section>
  );
}
