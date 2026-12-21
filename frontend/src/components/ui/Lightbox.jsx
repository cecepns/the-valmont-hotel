"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function Lightbox({ items, currentIndex, onClose, onNavigate }) {
  const isOpen = currentIndex !== null && currentIndex >= 0 && items[currentIndex];

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((currentIndex + 1) % items.length);
      if (e.key === "ArrowLeft")
        onNavigate((currentIndex - 1 + items.length) % items.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/92 backdrop-blur-md p-4 sm:p-8"
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="absolute top-5 right-5 z-20 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((currentIndex - 1 + items.length) % items.length);
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 text-white hover:bg-valmont-burgundy transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((currentIndex + 1) % items.length);
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 text-white hover:bg-valmont-burgundy transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            className="relative w-full max-w-5xl aspect-[16/10] max-h-[76vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={items[currentIndex].image}
              alt={items[currentIndex].title}
              fill
              sizes="(max-width: 1024px) 100vw, 80vw"
              className="object-contain rounded-sm"
              priority
            />
          </div>

          <div
            className="mt-4 text-center text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs uppercase tracking-[0.25em] text-valmont-gold-light">
              {items[currentIndex].category} • {currentIndex + 1} / {items.length}
            </p>
            <h4 className="font-serif text-xl sm:text-2xl mt-1">
              {items[currentIndex].title}
            </h4>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
