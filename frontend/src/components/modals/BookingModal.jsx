"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { CheckCircle2, Calendar, Users, Tag, Sparkles } from "lucide-react";
import { ROOMS_DATA } from "@/data/hotelData";
import {
  formatIDR,
  calculateNights,
  getDefaultDates,
  generateBookingCode,
} from "@/utils/formatters";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import LuxuryDatePicker from "@/components/ui/LuxuryDatePicker";
import LuxurySelect from "@/components/ui/LuxurySelect";

const ROOM_COUNT_OPTIONS = [
  { value: 1, label: "1 Room" },
  { value: 2, label: "2 Rooms" },
  { value: 3, label: "3 Rooms" },
];

export default function BookingModal({
  isOpen,
  onClose,
  bookingState,
  onUpdateBooking,
}) {
  const { today } = getDefaultDates();
  const [guest, setGuest] = useState({
    fullName: "",
    email: "",
    phone: "",
    specialRequest: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  const selectedRoom = useMemo(
    () =>
      ROOMS_DATA.find((r) => r.id === bookingState.selectedRoomId) ||
      ROOMS_DATA[0],
    [bookingState.selectedRoomId]
  );

  const nights = calculateNights(bookingState.checkIn, bookingState.checkOut);
  const subtotal = selectedRoom.pricePerNight * nights * bookingState.rooms;

  const promoDiscountRate =
    bookingState.promoCode?.trim().toUpperCase() === "VALMONT15"
      ? 0.15
      : bookingState.promoCode?.trim().toUpperCase() === "SUITEVIP"
      ? 0.1
      : bookingState.promoCode?.trim().toUpperCase() === "EXECBIZ"
      ? 0.1
      : 0;

  const discount = Math.round(subtotal * promoDiscountRate);
  const taxAndService = Math.round((subtotal - discount) * 0.11);
  const grandTotal = subtotal - discount + taxAndService;

  const handleClose = () => {
    setConfirmation(null);
    onClose();
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!guest.fullName.trim() || !guest.email.trim() || !guest.phone.trim()) {
      toast.error("Please complete your name, email, and phone number.");
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      const code = generateBookingCode();
      setSubmitting(false);
      setConfirmation({
        code,
        roomName: selectedRoom.name,
        nights,
        grandTotal,
        guestName: guest.fullName,
      });
      toast.success(`Reservation confirmed! Reference: ${code}`);
    }, 700);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={confirmation ? "Reservation Confirmed" : "Reserve Your Stay"}
      subtitle="THE VALMONT HOTEL • DIRECT BOOKING"
      maxWidth="max-w-3xl"
    >
      {confirmation ? (
        <div className="text-center py-6 space-y-5">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-valmont-burgundy font-semibold">
              Booking Reference
            </p>
            <p className="font-mono text-3xl font-bold text-valmont-charcoal mt-1">
              {confirmation.code}
            </p>
          </div>
          <p className="text-sm text-valmont-slate max-w-md mx-auto leading-relaxed">
            Thank you, <strong>{confirmation.guestName}</strong>! Your{" "}
            <strong>{confirmation.roomName}</strong> reservation for{" "}
            <strong>
              {confirmation.nights}{" "}
              {confirmation.nights > 1 ? "nights" : "night"}
            </strong>{" "}
            ({bookingState.checkIn} to {bookingState.checkOut}) has been
            registered. Our reservations desk has sent a summary to your email.
          </p>
          <div className="inline-block px-6 py-3 bg-valmont-cream border border-valmont-sand rounded-sm">
            <p className="text-xs text-valmont-slate">Estimated Total (incl. tax)</p>
            <p className="font-serif text-2xl font-bold text-valmont-burgundy">
              {formatIDR(confirmation.grandTotal)}
            </p>
          </div>
          <div className="pt-2">
            <Button variant="primary" onClick={handleClose}>
              Done
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleConfirm} className="space-y-6">
          {/* Room Selector */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-widest text-valmont-slate mb-2">
              Select Accommodation
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ROOMS_DATA.map((room) => {
                const active = room.id === selectedRoom.id;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => onUpdateBooking({ selectedRoomId: room.id })}
                    className={`text-left p-2.5 rounded-sm border transition-all ${
                      active
                        ? "border-valmont-burgundy bg-valmont-burgundy/5 ring-1 ring-valmont-burgundy"
                        : "border-valmont-sand hover:border-valmont-burgundy/50"
                    }`}
                  >
                    <div className="relative aspect-[16/10] rounded-sm overflow-hidden mb-2">
                      <Image
                        src={room.images[0]}
                        alt={room.name}
                        fill
                        sizes="200px"
                        className="object-cover"
                      />
                    </div>
                    <p className="font-serif text-base font-semibold text-valmont-charcoal leading-tight">
                      {room.name}
                    </p>
                    <p className="text-xs font-semibold text-valmont-burgundy mt-0.5">
                      {formatIDR(room.pricePerNight)} / night
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dates & Guests */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-valmont-slate mb-1">
                <Calendar className="w-3.5 h-3.5 text-valmont-burgundy" />
                Check-In
              </label>
              <LuxuryDatePicker
                value={bookingState.checkIn}
                minDate={today}
                onChange={(val) => onUpdateBooking({ checkIn: val })}
              />
            </div>
            <div>
              <label className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-valmont-slate mb-1">
                <Calendar className="w-3.5 h-3.5 text-valmont-burgundy" />
                Check-Out
              </label>
              <LuxuryDatePicker
                value={bookingState.checkOut}
                minDate={bookingState.checkIn || today}
                onChange={(val) => onUpdateBooking({ checkOut: val })}
              />
            </div>
            <div>
              <label className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-valmont-slate mb-1">
                <Users className="w-3.5 h-3.5 text-valmont-burgundy" />
                Rooms
              </label>
              <LuxurySelect
                value={bookingState.rooms}
                options={ROOM_COUNT_OPTIONS}
                onChange={(val) => onUpdateBooking({ rooms: Number(val) })}
              />
            </div>
            <div>
              <label className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-valmont-slate mb-1">
                <Tag className="w-3.5 h-3.5 text-valmont-burgundy" />
                Promo Code
              </label>
              <input
                type="text"
                value={bookingState.promoCode}
                onChange={(e) =>
                  onUpdateBooking({ promoCode: e.target.value.toUpperCase() })
                }
                placeholder="VALMONT15"
                className="w-full px-3 py-2 text-sm border border-valmont-sand rounded-sm focus:outline-none focus:border-valmont-burgundy"
              />
            </div>
          </div>

          {/* Guest Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-valmont-slate mb-1">
                Guest Full Name *
              </label>
              <input
                type="text"
                value={guest.fullName}
                onChange={(e) =>
                  setGuest({ ...guest, fullName: e.target.value })
                }
                placeholder="Full name"
                className="w-full px-3 py-2 text-sm border border-valmont-sand rounded-sm focus:outline-none focus:border-valmont-burgundy"
                required
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-valmont-slate mb-1">
                Email Address *
              </label>
              <input
                type="email"
                value={guest.email}
                onChange={(e) => setGuest({ ...guest, email: e.target.value })}
                placeholder="email@domain.com"
                className="w-full px-3 py-2 text-sm border border-valmont-sand rounded-sm focus:outline-none focus:border-valmont-burgundy"
                required
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-valmont-slate mb-1">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                value={guest.phone}
                onChange={(e) => setGuest({ ...guest, phone: e.target.value })}
                placeholder="+62 812..."
                className="w-full px-3 py-2 text-sm border border-valmont-sand rounded-sm focus:outline-none focus:border-valmont-burgundy"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-valmont-slate mb-1">
              Special Requests (Optional)
            </label>
            <input
              type="text"
              value={guest.specialRequest}
              onChange={(e) =>
                setGuest({ ...guest, specialRequest: e.target.value })
              }
              placeholder="e.g. High floor mountain view, honeymoon setup, late check-in"
              className="w-full px-3 py-2 text-sm border border-valmont-sand rounded-sm focus:outline-none focus:border-valmont-burgundy"
            />
          </div>

          {/* Price Summary */}
          <div className="p-4 bg-valmont-cream rounded-sm border border-valmont-sand space-y-2 text-sm">
            <div className="flex justify-between text-valmont-slate">
              <span>
                {selectedRoom.name} × {nights} night{nights > 1 ? "s" : ""} ×{" "}
                {bookingState.rooms} room{bookingState.rooms > 1 ? "s" : ""}
              </span>
              <span>{formatIDR(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-700 font-medium">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Promo ({bookingState.promoCode})
                </span>
                <span>-{formatIDR(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-valmont-slate">
              <span>Taxes & Service (11%)</span>
              <span>{formatIDR(taxAndService)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-valmont-sand font-semibold text-base text-valmont-charcoal">
              <span>Total Estimated Stay</span>
              <span className="font-serif text-xl text-valmont-burgundy">
                {formatIDR(grandTotal)}
              </span>
            </div>
          </div>

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">
            <Button variant="ghost" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting ? "Confirming..." : "Confirm Reservation"}
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
