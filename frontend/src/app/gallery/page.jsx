import PageHero from "@/components/layout/PageHero";
import GallerySection from "@/components/sections/GallerySection";

export const metadata = {
  title: "Photo Gallery",
  description:
    "Take a visual tour of The Valmont Hotel — neoclassical architecture, rooms & suites, dining, rooftop panorama, and Grand Ballroom.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        image="/images/rooftop/rooftop-1.jpeg"
        eyebrow="VISUAL TOUR"
        title="Gallery"
        subtitle="A curated look inside our neoclassical landmark, mountain-view suites, dining spaces, and event venues."
      />
      <GallerySection />
    </>
  );
}
