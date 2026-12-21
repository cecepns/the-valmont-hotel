"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BedDouble, Tag, Presentation, Phone } from "lucide-react";

const MOBILE_NAV_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Rooms", href: "/rooms", icon: BedDouble },
  { label: "Offers", href: "/offers", icon: Tag },
  { label: "Meetings", href: "/meetings", icon: Presentation },
  { label: "Contact", href: "/contact", icon: Phone },
];

export default function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="lg:hidden fixed bottom-3 left-3 right-3 z-40"
    >
      <div className="mx-auto max-w-md rounded-2xl bg-valmont-charcoal/90 backdrop-blur-xl border border-valmont-gold/30 shadow-luxury-lg px-2 py-2 grid grid-cols-5 items-center">
        {MOBILE_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col items-center justify-center gap-1 py-0.5 focus:outline-none"
            >
              <span
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isActive
                    ? "bg-valmont-burgundy text-white ring-2 ring-valmont-gold/50 shadow-md scale-105"
                    : "text-white/75 hover:text-valmont-gold-light"
                }`}
              >
                <Icon className="w-[18px] h-[18px]" strokeWidth={1.75} />
              </span>
              <span
                className={`text-[10px] tracking-wide transition-colors ${
                  isActive
                    ? "text-valmont-gold-light font-semibold"
                    : "text-white/70 font-normal"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
