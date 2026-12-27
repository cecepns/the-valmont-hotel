"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, CalendarCheck } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { HOTEL_INFO, NAV_LINKS } from "@/data/hotelData";
import { useLanguage } from "@/context/LanguageContext";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";

export default function Navbar({ onBookNow }) {
  const { isScrolled } = useScrollPosition(40);
  const { t } = useLanguage();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-400 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm py-3 border-b border-valmont-sand"
            : "bg-gradient-to-b from-black/75 via-black/35 to-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          {/* Left: Transparent PNG Logo Only (no duplicate text title) */}
          <Link
            href="/"
            className="relative flex items-center shrink-0 focus:outline-none"
            aria-label={HOTEL_INFO.name}
          >
            <div className="relative h-12 w-28 sm:h-14 sm:w-32">
              <Image
                src={isScrolled ? HOTEL_INFO.logo : HOTEL_INFO.logoLight}
                alt={HOTEL_INFO.name}
                fill
                sizes="128px"
                className="object-contain object-left transition-opacity duration-300"
                priority
              />
            </div>
          </Link>

          {/* Center: Clean Single-Row Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-6 xl:gap-8"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap text-[13px] font-medium tracking-[0.06em] transition-colors relative py-1.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-valmont-gold after:transition-all ${
                    isActive
                      ? isScrolled
                        ? "text-valmont-burgundy after:w-full"
                        : "text-valmont-gold-light after:w-full"
                      : isScrolled
                      ? "text-valmont-charcoal hover:text-valmont-burgundy after:w-0 hover:after:w-full"
                      : "text-white/90 hover:text-white after:w-0 hover:after:w-full"
                  }`}
                >
                  {t.nav[link.label] || link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Language Switcher + Crisp Single-Line Outline CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div className="hidden sm:block">
              <LanguageSwitcher light={!isScrolled} />
            </div>

            <button
              type="button"
              onClick={onBookNow}
              className={`whitespace-nowrap px-4 py-2 lg:px-6 lg:py-2.5 text-[11px] lg:text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 border rounded-none cursor-pointer ${
                isScrolled
                  ? "border-valmont-burgundy text-valmont-burgundy hover:bg-valmont-burgundy hover:text-white"
                  : "border-white text-white hover:bg-white hover:text-valmont-charcoal"
              }`}
            >
              {t.nav.bookNow}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className={`lg:hidden p-2 rounded-sm transition-colors ${
                isScrolled
                  ? "text-valmont-charcoal hover:bg-valmont-sand"
                  : "text-white hover:bg-white/15"
              }`}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.28 }}
              className="fixed top-0 right-0 bottom-0 w-72 max-w-[85vw] bg-white shadow-2xl flex flex-col justify-between p-6 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-valmont-sand">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className="relative h-12 w-28"
                  >
                    <Image
                      src={HOTEL_INFO.logo}
                      alt={HOTEL_INFO.name}
                      fill
                      sizes="112px"
                      className="object-contain object-left"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-2 text-valmont-slate hover:text-valmont-charcoal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1">
                  {NAV_LINKS.map((link) => {
                    const isActive =
                      link.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(link.href);

                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`px-3.5 py-3 text-sm font-medium tracking-[0.08em] rounded-sm transition-colors ${
                          isActive
                            ? "bg-valmont-burgundy/10 text-valmont-burgundy font-semibold"
                            : "text-valmont-charcoal hover:bg-valmont-cream hover:text-valmont-burgundy"
                        }`}
                      >
                        {t.nav[link.label] || link.label}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-6 border-t border-valmont-sand space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-valmont-slate">
                    Language
                  </span>
                  <LanguageSwitcher />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookNow();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-valmont-burgundy text-white text-xs font-semibold uppercase tracking-[0.18em] rounded-sm hover:bg-valmont-burgundy-dark transition-colors"
                >
                  <CalendarCheck className="w-4 h-4" />
                  {t.nav.bookNow}
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
