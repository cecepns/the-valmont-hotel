"use client";

import PageHero from "@/components/layout/PageHero";
import RoomsSection from "@/components/sections/RoomsSection";
import { useHotelActions } from "@/context/BookingContext";
import { Wifi, Car, Coffee, ShieldCheck, Sparkles, Utensils } from "lucide-react";

const ROOM_FEATURES = [
  { icon: Wifi, label: "High-Speed Fiber Wi-Fi" },
  { icon: Coffee, label: "Daily Buffet Breakfast" },
  { icon: Car, label: "Free Basement Parking" },
  { icon: Utensils, label: "24-Hour Room Service" },
  { icon: Sparkles, label: "Daily Housekeeping" },
  { icon: ShieldCheck, label: "Keycard Floor Access" },
];

export default function RoomsPageClient() {
  const { openRoomDetail, openBookingWithRoom } = useHotelActions();

  return (
    <>
      <PageHero
        image="/images/suite/suite-1.jpeg"
        eyebrow="ACCOMMODATIONS"
        title="Rooms & Suites"
        subtitle="Experience neoclassical refinement with plush Egyptian cotton bedding, marble rain showers, and serene mountain views."
      />

      <section className="py-12 bg-valmont-cream border-b border-valmont-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {ROOM_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.label}
                  className="flex flex-col items-center text-center gap-2 p-4 bg-white rounded-sm border border-valmont-sand/80"
                >
                  <Icon className="w-5 h-5 text-valmont-burgundy" />
                  <span className="text-xs font-medium text-valmont-charcoal">
                    {feat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <RoomsSection
        onViewDetail={openRoomDetail}
        onBookRoom={(roomId) => openBookingWithRoom(roomId)}
      />
    </>
  );
}
