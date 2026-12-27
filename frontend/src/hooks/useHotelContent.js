"use client";

import { useState, useEffect } from "react";
import { request } from "@/utils/request";
import { API_ENDPOINTS } from "@/utils/endpoints";
import { ROOMS_DATA, SPECIAL_OFFERS } from "@/data/hotelData";

export function useHotelContent() {
  const [rooms, setRooms] = useState(ROOMS_DATA);
  const [offers, setOffers] = useState(SPECIAL_OFFERS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadContent() {
      try {
        const [roomsRes, offersRes] = await Promise.all([
          request.get(API_ENDPOINTS.ROOMS.LIST, { limit: 20 }),
          request.get(API_ENDPOINTS.OFFERS.LIST, { limit: 20 }),
        ]);

        if (active && roomsRes?.success && Array.isArray(roomsRes.data) && roomsRes.data.length) {
          setRooms(roomsRes.data);
        }
        if (active && offersRes?.success && Array.isArray(offersRes.data) && offersRes.data.length) {
          setOffers(offersRes.data);
        }
      } catch {
        // Graceful fallback to local data if API is unavailable
      } finally {
        if (active) setLoading(false);
      }
    }

    loadContent();
    return () => {
      active = false;
    };
  }, []);

  return { rooms, offers, loading };
}
