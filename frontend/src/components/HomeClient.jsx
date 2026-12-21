"use client";

import dynamic from "next/dynamic";
import HeroSection from "@/components/sections/HeroSection";
import OverviewSection from "@/components/sections/OverviewSection";
import RoomsShowcaseHome from "@/components/sections/RoomsShowcaseHome";
import OffersSection from "@/components/sections/OffersSection";
import { useHotelActions } from "@/context/BookingContext";

const GallerySection = dynamic(
  () => import("@/components/sections/GallerySection"),
  {
    loading: () => (
      <div className="py-24 text-center text-sm text-valmont-slate">
        Loading visual tour...
      </div>
    ),
  }
);

export default function HomeClient() {
  const { openBookingWithRoom, openRoomDetail } = useHotelActions();

  return (
    <>
      <HeroSection />

      <OverviewSection />

      <RoomsShowcaseHome onViewDetail={openRoomDetail} />

      <GallerySection />

      <OffersSection
        onSelectOffer={(roomId, code) => openBookingWithRoom(roomId, code)}
      />
    </>
  );
}
