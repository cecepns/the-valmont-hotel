"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import FloatingConcierge from "@/components/ui/FloatingConcierge";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";
import { BookingProvider, useHotelActions } from "@/context/BookingContext";
import { LanguageProvider } from "@/context/LanguageContext";

const RoomDetailModal = dynamic(
  () => import("@/components/modals/RoomDetailModal"),
  { ssr: false }
);

const EventInquiryModal = dynamic(
  () => import("@/components/modals/EventInquiryModal"),
  { ssr: false }
);

function ShellInner({ children }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");

  const {
    openBookingWithRoom,
    detailRoom,
    closeRoomDetail,
    inquiryVenue,
    closeInquiry,
  } = useHotelActions();

  if (isAdminRoute) {
    return (
      <>
        <ScrollProgressBar />
        {children}
      </>
    );
  }

  return (
    <>
      <ScrollProgressBar />
      <Navbar onBookNow={() => openBookingWithRoom()} />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <MobileBottomNav />
      <FloatingConcierge onBookNow={() => openBookingWithRoom()} />

      <RoomDetailModal
        room={detailRoom}
        isOpen={Boolean(detailRoom)}
        onClose={closeRoomDetail}
        onBookRoom={(roomId) => openBookingWithRoom(roomId)}
      />

      <EventInquiryModal
        isOpen={Boolean(inquiryVenue)}
        onClose={closeInquiry}
        venueTitle={inquiryVenue}
      />
    </>
  );
}

export default function SiteShell({ children }) {
  return (
    <LanguageProvider>
      <BookingProvider>
        <ShellInner>{children}</ShellInner>
      </BookingProvider>
    </LanguageProvider>
  );
}
