"use client";

import { Calendar, Users, Tag, Search } from "lucide-react";
import { getDefaultDates } from "@/utils/formatters";
import { useHotelActions } from "@/context/BookingContext";
import { useLanguage } from "@/context/LanguageContext";
import Button from "@/components/ui/Button";
import LuxuryDatePicker from "@/components/ui/LuxuryDatePicker";
import LuxurySelect from "@/components/ui/LuxurySelect";

const GUEST_ROOM_OPTIONS = [
  { value: "1-1", label: "1 Adult • 1 Room" },
  { value: "2-1", label: "2 Adults • 1 Room" },
  { value: "3-1", label: "3 Adults • 1 Room" },
  { value: "4-2", label: "4 Adults • 2 Rooms" },
];

export default function BookingBar() {
  const { bookingState, updateBooking, openBookingWithRoom } =
    useHotelActions();
  const { t } = useLanguage();
  const { today } = getDefaultDates();

  const handleSubmit = (e) => {
    e.preventDefault();
    openBookingWithRoom();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/95 backdrop-blur-md rounded-sm shadow-luxury-lg border border-valmont-gold/30 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
    >
      <div>
        <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-valmont-slate mb-1.5">
          <Calendar className="w-3.5 h-3.5 text-valmont-burgundy" />
          {t.bookingBar.arrival}
        </label>
        <LuxuryDatePicker
          value={bookingState.checkIn}
          minDate={today}
          onChange={(val) => updateBooking({ checkIn: val })}
          placeholder={t.bookingBar.selectArrival}
        />
      </div>

      <div>
        <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-valmont-slate mb-1.5">
          <Calendar className="w-3.5 h-3.5 text-valmont-burgundy" />
          {t.bookingBar.departure}
        </label>
        <LuxuryDatePicker
          value={bookingState.checkOut}
          minDate={bookingState.checkIn || today}
          onChange={(val) => updateBooking({ checkOut: val })}
          placeholder={t.bookingBar.selectDeparture}
        />
      </div>

      <div>
        <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-valmont-slate mb-1.5">
          <Users className="w-3.5 h-3.5 text-valmont-burgundy" />
          {t.bookingBar.guestsRooms}
        </label>
        <LuxurySelect
          value={`${bookingState.adults}-${bookingState.rooms}`}
          options={GUEST_ROOM_OPTIONS}
          onChange={(val) => {
            const [adults, rooms] = val.split("-").map(Number);
            updateBooking({ adults, rooms });
          }}
        />
      </div>

      <div>
        <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-valmont-slate mb-1.5">
          <Tag className="w-3.5 h-3.5 text-valmont-burgundy" />
          {t.bookingBar.promoCode}
        </label>
        <input
          type="text"
          placeholder="e.g. VALMONT15"
          value={bookingState.promoCode}
          onChange={(e) =>
            updateBooking({ promoCode: e.target.value.toUpperCase() })
          }
          className="w-full px-3.5 py-2.5 text-sm border border-valmont-sand rounded-sm bg-valmont-cream/60 text-valmont-charcoal placeholder:text-valmont-slate/50 focus:outline-none focus:border-valmont-burgundy"
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        size="md"
        className="w-full h-[42px] whitespace-nowrap"
      >
        <Search className="w-4 h-4" />
        {t.bookingBar.bookNow}
      </Button>
    </form>
  );
}
