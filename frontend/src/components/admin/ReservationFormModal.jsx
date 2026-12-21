"use client";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import LuxuryDatePicker from "@/components/ui/LuxuryDatePicker";
import LuxurySelect from "@/components/ui/LuxurySelect";
import { ROOM_UNITS } from "@/data/adminData";
import { calculateNights, formatIDR, generateBookingCode } from "@/utils/formatters";

const CHANNEL_OPTIONS = [
  { value: "Direct", label: "Direct Website" },
  { value: "Booking.com", label: "Booking.com (Hostex)" },
  { value: "Agoda", label: "Agoda (Hostex)" },
  { value: "Airbnb", label: "Airbnb (Hostex)" },
  { value: "Traveloka", label: "Traveloka (Hostex)" },
];

const STATUS_OPTIONS = [
  { value: "Confirmed", label: "Confirmed" },
  { value: "Checked In", label: "Checked In" },
  { value: "Pending", label: "Pending" },
  { value: "Checked Out", label: "Checked Out" },
  { value: "Cancelled", label: "Cancelled" },
];

const UNIT_OPTIONS = ROOM_UNITS.map((u) => ({
  value: u.number,
  label: `Room ${u.number} — ${u.typeName} (${formatIDR(u.rate)}/nt)`,
}));

export default function ReservationFormModal({
  isOpen,
  onClose,
  initialData,
  onSave,
}) {
  const isEdit = Boolean(initialData?.id);

  const [form, setForm] = useState({
    guestName: "",
    email: "",
    phone: "",
    roomUnit: "101",
    channel: "Direct",
    checkIn: "",
    checkOut: "",
    guests: 2,
    status: "Confirmed",
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        guestName: initialData.guestName || "",
        email: initialData.email || "",
        phone: initialData.phone || "",
        roomUnit: initialData.roomUnit || "101",
        channel: initialData.channel || "Direct",
        checkIn: initialData.checkIn || "",
        checkOut: initialData.checkOut || "",
        guests: initialData.guests || 2,
        status: initialData.status || "Confirmed",
      });
    }
  }, [initialData, isOpen]);

  const selectedUnit =
    ROOM_UNITS.find((u) => u.number === form.roomUnit) || ROOM_UNITS[0];
  const nights = calculateNights(form.checkIn, form.checkOut);
  const estimatedTotal = selectedUnit.rate * nights;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.guestName.trim() || !form.checkIn || !form.checkOut) {
      toast.error("Please fill in Guest Name, Check-In, and Check-Out dates.");
      return;
    }

    const payload = {
      ...(isEdit ? initialData : {}),
      id: isEdit ? initialData.id : generateBookingCode(),
      guestName: form.guestName.trim(),
      email: form.email.trim() || "guest@example.com",
      phone: form.phone.trim() || "+62 812 0000 0000",
      roomUnit: form.roomUnit,
      roomType: selectedUnit.typeName,
      channel: form.channel,
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      guests: Number(form.guests),
      total: estimatedTotal,
      status: form.status,
      syncedViaHostex: true,
    };

    onSave(payload, isEdit);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? `Edit Reservation ${initialData.id}` : "New Reservation"}
      subtitle="THE VALMONT PMS • RESERVATION"
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
              Guest Full Name *
            </label>
            <input
              type="text"
              value={form.guestName}
              onChange={(e) => setForm({ ...form, guestName: e.target.value })}
              placeholder="e.g. Nadia Kusuma"
              className="w-full px-3.5 py-2.5 text-sm border border-valmont-sand rounded-sm focus:outline-none focus:border-valmont-burgundy"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="guest@example.com"
              className="w-full px-3.5 py-2.5 text-sm border border-valmont-sand rounded-sm focus:outline-none focus:border-valmont-burgundy"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
              Room Unit
            </label>
            <LuxurySelect
              value={form.roomUnit}
              options={UNIT_OPTIONS}
              onChange={(val) => setForm({ ...form, roomUnit: val })}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
              Booking Channel
            </label>
            <LuxurySelect
              value={form.channel}
              options={CHANNEL_OPTIONS}
              onChange={(val) => setForm({ ...form, channel: val })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
              Check-In *
            </label>
            <LuxuryDatePicker
              value={form.checkIn}
              onChange={(val) => setForm({ ...form, checkIn: val })}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
              Check-Out *
            </label>
            <LuxuryDatePicker
              value={form.checkOut}
              minDate={form.checkIn}
              onChange={(val) => setForm({ ...form, checkOut: val })}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
              Status
            </label>
            <LuxurySelect
              value={form.status}
              options={STATUS_OPTIONS}
              onChange={(val) => setForm({ ...form, status: val })}
            />
          </div>
        </div>

        <div className="p-3.5 bg-valmont-cream rounded-sm border border-valmont-sand flex items-center justify-between text-sm">
          <span className="text-valmont-slate">
            Estimated Total ({nights} night{nights > 1 ? "s" : ""})
          </span>
          <span className="font-serif text-xl font-bold text-valmont-burgundy">
            {formatIDR(estimatedTotal)}
          </span>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {isEdit ? "Save Changes" : "Create Reservation"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
