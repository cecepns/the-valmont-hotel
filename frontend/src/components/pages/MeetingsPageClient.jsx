"use client";

import PageHero from "@/components/layout/PageHero";
import MeetingsEventsSection from "@/components/sections/MeetingsEventsSection";
import { useHotelActions } from "@/context/BookingContext";

export default function MeetingsPageClient() {
  const { openInquiry } = useHotelActions();

  return (
    <>
      <PageHero
        image="/images/ballroom/ballroom-1.jpeg"
        eyebrow="MEETINGS & CELEBRATIONS"
        title="Meetings & Events"
        subtitle="Host distinguished conferences, weddings, and gala dinners in our pillarless Valmont Grand Ballroom."
      />
      <MeetingsEventsSection onRequestProposal={openInquiry} />
    </>
  );
}
