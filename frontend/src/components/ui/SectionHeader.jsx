"use client";

import { motion } from "framer-motion";

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}) {
  const alignment =
    align === "left" ? "text-left items-start" : "text-center items-center mx-auto";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className={`flex flex-col max-w-3xl mb-12 md:mb-16 ${alignment}`}
    >
      {eyebrow && (
        <span
          className={`text-xs font-semibold uppercase tracking-[0.28em] mb-3 ${
            light ? "text-valmont-gold-light" : "text-valmont-burgundy"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight ${
          light ? "text-white" : "text-valmont-charcoal"
        }`}
      >
        {title}
      </h2>
      <div
        className={`w-16 h-[2px] mt-5 mb-5 ${
          light ? "bg-valmont-gold" : "bg-valmont-gold"
        }`}
      />
      {description && (
        <p
          className={`text-sm sm:text-base leading-relaxed ${
            light ? "text-white/80" : "text-valmont-slate"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
