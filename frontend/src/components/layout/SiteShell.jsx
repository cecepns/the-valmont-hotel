"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import FloatingConcierge from "@/components/ui/FloatingConcierge";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";
import { BookingProvider, useHotelActions } from "@/context/BookingContext";

const BookingModal = dynamic(
  () => import("@/components/modals/BookingModal"),
  { ssr: false }
);

const RoomDetailModal = dynamic(
  () => import("@/components/modals/RoomDetailModal"),
  { ssr: false }
);

const EventInquiryModal = dynamic(
  () => import("@/components/modals/EventInquiryModal"),
  { ssr: false }
);

function ShellInner({ children }) {
  const {
    bookingState,
    updateBooking,
    isBookingOpen,
    openBookingWithRoom,
    closeBooking,
    detailRoom,
    closeRoomDetail,
    inquiryVenue,
    closeInquiry,
  } = useHotelActions();

  return (
    <>
      <ScrollProgressBar />
      <Navbar onBookNow={() => openBookingWithRoom()} />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <MobileBottomNav />
      <FloatingConcierge onBookNow={() => openBookingWithRoom()} />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={closeBooking}
        bookingState={bookingState}
        onUpdateBooking={updateBooking}
      />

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
    <BookingProvider>
      <ShellInner>{children}</ShellInner>
    </BookingProvider>
  );
}
