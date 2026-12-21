"use client";

import { createContext, useContext, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useBooking } from "@/hooks/useBooking";

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const router = useRouter();
  const booking = useBooking();
  const [detailRoom, setDetailRoom] = useState(null);
  const [inquiryVenue, setInquiryVenue] = useState(null);

  const openBookingWithRoom = useCallback(
    (roomId, promo = "") => {
      if (roomId || promo) {
        booking.updateBooking({
          ...(roomId ? { selectedRoomId: roomId } : {}),
          ...(promo ? { promoCode: promo } : {}),
        });
      }
      router.push("/booking");
    },
    [booking, router]
  );

  const openRoomDetail = useCallback((room) => setDetailRoom(room), []);
  const closeRoomDetail = useCallback(() => setDetailRoom(null), []);
  const openInquiry = useCallback((venue) => setInquiryVenue(venue), []);
  const closeInquiry = useCallback(() => setInquiryVenue(null), []);

  return (
    <BookingContext.Provider
      value={{
        ...booking,
        openBookingWithRoom,
        detailRoom,
        openRoomDetail,
        closeRoomDetail,
        inquiryVenue,
        openInquiry,
        closeInquiry,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useHotelActions() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useHotelActions must be used within BookingProvider");
  }
  return ctx;
}
