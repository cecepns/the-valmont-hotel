"use client";

import { Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function LanguageSwitcher({ light = false }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center rounded-sm border text-[11px] font-semibold uppercase tracking-wider overflow-hidden shrink-0 ${
        light
          ? "border-white/40 bg-black/25 text-white"
          : "border-valmont-sand bg-valmont-cream text-valmont-charcoal"
      }`}
    >
      <span
        className={`pl-2 pr-1 flex items-center ${
          light ? "text-valmont-gold-light" : "text-valmont-burgundy"
        }`}
      >
        <Globe className="w-3.5 h-3.5" />
      </span>
      <button
        type="button"
        onClick={() => setLang("id")}
        className={`px-2 py-1.5 transition-colors cursor-pointer ${
          lang === "id"
            ? light
              ? "bg-white text-valmont-charcoal"
              : "bg-valmont-burgundy text-white"
            : "hover:opacity-80"
        }`}
      >
        ID
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`px-2 py-1.5 transition-colors cursor-pointer ${
          lang === "en"
            ? light
              ? "bg-white text-valmont-charcoal"
              : "bg-valmont-burgundy text-white"
            : "hover:opacity-80"
        }`}
      >
        EN
      </button>
    </div>
  );
}
