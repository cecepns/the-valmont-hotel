"use client";

import PageHero from "@/components/layout/PageHero";
import DiningSection from "@/components/sections/DiningSection";
import { useHotelActions } from "@/context/BookingContext";

export default function DiningPageClient() {
  const { openInquiry } = useHotelActions();

  return (
    <>
      <PageHero
        image="/images/restaurant/restaurant-1.jpeg"
        eyebrow="CULINARY JOURNEY"
        title="Dining & Rooftop"
        subtitle="From artisanal highland breakfasts at Le Valmont to golden-hour mocktails on our 360° Sky Terrace."
      />
      <DiningSection onReserveTable={openInquiry} />
    </>
  );
}
