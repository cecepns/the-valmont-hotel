"use client";

import { createContext, useContext, useState, useCallback } from "react";
import { useBooking } from "@/hooks/useBooking";

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const booking = useBooking();
  const [detailRoom, setDetailRoom] = useState(null);
  const [inquiryVenue, setInquiryVenue] = useState(null);

  const openRoomDetail = useCallback((room) => setDetailRoom(room), []);
  const closeRoomDetail = useCallback(() => setDetailRoom(null), []);
  const openInquiry = useCallback((venue) => setInquiryVenue(venue), []);
  const closeInquiry = useCallback(() => setInquiryVenue(null), []);

  return (
    <BookingContext.Provider
      value={{
        ...booking,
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
