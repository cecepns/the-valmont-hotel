"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { TRANSLATIONS } from "@/data/translations";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("en");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem("valmont_lang");
    if (saved === "id" || saved === "en") {
      setLangState(saved);
    }
  }, []);

  const setLang = useCallback((nextLang) => {
    const normalized = nextLang === "id" ? "id" : "en";
    setLangState(normalized);
    if (typeof window !== "undefined") {
      localStorage.setItem("valmont_lang", normalized);
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "en" ? "id" : "en");
  }, [lang, setLang]);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      lang: "en",
      setLang: () => {},
      toggleLang: () => {},
      t: TRANSLATIONS.en,
    };
  }
  return ctx;
}
