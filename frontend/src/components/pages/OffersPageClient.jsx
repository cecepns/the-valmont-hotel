"use client";

import PageHero from "@/components/layout/PageHero";
import OffersSection from "@/components/sections/OffersSection";
import { useHotelActions } from "@/context/BookingContext";

export default function OffersPageClient() {
  const { openBookingWithRoom } = useHotelActions();

  return (
    <>
      <PageHero
        image="/images/building/building-day-2.jpeg"
        eyebrow="SPECIAL PRIVILEGES"
        title="Offers & Packages"
        subtitle="Unlock exclusive direct-booking rates, romantic suite retreats, and executive stay privileges."
      />
      <OffersSection
        onSelectOffer={(roomId, code) => openBookingWithRoom(roomId, code)}
      />
    </>
  );
}
