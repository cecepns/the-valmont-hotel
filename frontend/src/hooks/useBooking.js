"use client";

import { useState, useCallback } from "react";
import { getDefaultDates } from "@/utils/formatters";

export function useBooking() {
  const defaults = getDefaultDates();

  const [bookingState, setBookingState] = useState({
    checkIn: defaults.checkIn,
    checkOut: defaults.checkOut,
    adults: 2,
    children: 0,
    rooms: 1,
    promoCode: "",
    selectedRoomId: "valmont-suite",
  });

  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const updateBooking = useCallback((patch) => {
    setBookingState((prev) => ({ ...prev, ...patch }));
  }, []);

  const openBookingWithRoom = useCallback((roomId, promo = "") => {
    setBookingState((prev) => ({
      ...prev,
      selectedRoomId: roomId || prev.selectedRoomId,
      promoCode: promo !== undefined && promo !== "" ? promo : prev.promoCode,
    }));
    setIsBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsBookingOpen(false);
  }, []);

  return {
    bookingState,
    updateBooking,
    isBookingOpen,
    setIsBookingOpen,
    openBookingWithRoom,
    closeBooking,
  };
}
