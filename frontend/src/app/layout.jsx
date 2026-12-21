import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import NextTopLoader from "nextjs-toploader";
import { HOTEL_INFO } from "@/data/hotelData";
import SiteShell from "@/components/layout/SiteShell";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://thevalmonthotel.com"
  ),
  title: {
    default: `${HOTEL_INFO.name} | Luxury Boutique Hotel & Grand Ballroom`,
    template: `%s | ${HOTEL_INFO.name}`,
  },
  description:
    "Experience timeless European elegance at The Valmont Hotel. Enjoy panoramic highland mountain views, refined Superior, Executive Deluxe & Valmont Suite rooms, Le Valmont Dining, 360° Sky Terrace, and our Grand Ballroom.",
  keywords: [
    "The Valmont Hotel",
    "luxury hotel",
    "boutique hotel",
    "Valmont Suite",
    "Grand Ballroom",
    "rooftop hotel",
    "mountain view hotel",
    "Bukittinggi luxury hotel",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: HOTEL_INFO.name,
    title: `${HOTEL_INFO.name} — ${HOTEL_INFO.tagline}`,
    description: HOTEL_INFO.shortDescription,
    images: [
      {
        url: "/images/building/building-day-1.jpeg",
        width: 1200,
        height: 630,
        alt: "The Valmont Hotel Highland Panorama",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${HOTEL_INFO.name} — Luxury Highland Sanctuary`,
    description: HOTEL_INFO.shortDescription,
    images: ["/images/building/building-day-1.jpeg"],
  },
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({ children }) {
  const hotelSchema = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: HOTEL_INFO.name,
    description: HOTEL_INFO.shortDescription,
    image: "/images/building/building-day-1.jpeg",
    logo: HOTEL_INFO.logo,
    telephone: HOTEL_INFO.phone,
    email: HOTEL_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: HOTEL_INFO.address,
      addressCountry: "ID",
    },
    starRating: {
      "@type": "Rating",
      ratingValue: "5",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(HOTEL_INFO.rating),
      reviewCount: String(HOTEL_INFO.reviewCount),
    },
    checkinTime: "14:00",
    checkoutTime: "12:00",
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="antialiased selection:bg-valmont-burgundy selection:text-white">
        <NextTopLoader
          color="#C5A059"
          initialPosition={0.12}
          crawlSpeed={180}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={250}
          shadow="0 0 10px #C5A059, 0 0 5px #7A1F2B"
          zIndex={9999}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelSchema) }}
        />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: "#1A1818",
              color: "#FAF8F5",
              border: "1px solid rgba(197, 160, 89, 0.35)",
              fontSize: "13px",
            },
          }}
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
