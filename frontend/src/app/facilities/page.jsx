import PageHero from "@/components/layout/PageHero";
import FacilitiesSection from "@/components/sections/FacilitiesSection";

export const metadata = {
  title: "Facilities & Experience",
  description:
    "Discover our grand chandelier lobby, 360° mountain rooftop, spa-inspired marble bathrooms, keycard elevators, and covered basement parking.",
};

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        image="/images/lobby/lobby-2.jpeg"
        eyebrow="EXPERIENCE & AMENITIES"
        title="Hotel Facilities"
        subtitle="Every space at The Valmont Hotel is thoughtfully crafted to deliver effortless luxury and peace of mind."
      />
      <FacilitiesSection />
    </>
  );
}
