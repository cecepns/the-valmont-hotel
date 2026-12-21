"use client";

import HeroSection from "@/components/sections/HeroSection";
import OverviewSection from "@/components/sections/OverviewSection";
import JourneysSpotlightSection from "@/components/sections/JourneysSpotlightSection";
import RoomsShowcaseHome from "@/components/sections/RoomsShowcaseHome";
import OffersSection from "@/components/sections/OffersSection";
import { useHotelActions } from "@/context/BookingContext";

export default function HomeClient() {
  const { openBookingWithRoom, openRoomDetail } = useHotelActions();

  return (
    <>
      <HeroSection />

      <OverviewSection />

      <JourneysSpotlightSection />

      <RoomsShowcaseHome onViewDetail={openRoomDetail} />

      <OffersSection
        onSelectOffer={(roomId, code) => openBookingWithRoom(roomId, code)}
      />
    </>
  );
}
