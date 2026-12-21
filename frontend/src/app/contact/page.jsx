import PageHero from "@/components/layout/PageHero";
import LocationContactSection from "@/components/sections/LocationContactSection";
import FaqSection from "@/components/sections/FaqSection";

export const metadata = {
  title: "FAQ & Contact",
  description:
    "Contact The Valmont Hotel 24-hour concierge desk for reservations, ballroom inquiries, airport transfers, and guest FAQs.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        image="/images/building/building-night.jpeg"
        eyebrow="CONCIERGE & SUPPORT"
        title="FAQ & Contact"
        subtitle="Our 24-hour reservations and concierge team is always ready to personalize your highland stay."
      />
      <LocationContactSection />
      <FaqSection />
    </>
  );
}
