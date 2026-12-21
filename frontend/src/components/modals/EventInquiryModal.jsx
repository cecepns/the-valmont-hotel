"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Send } from "lucide-react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import LuxuryDatePicker from "@/components/ui/LuxuryDatePicker";
import { getDefaultDates } from "@/utils/formatters";

export default function EventInquiryModal({ isOpen, onClose, venueTitle }) {
  const { today } = getDefaultDates();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    guests: "20",
    notes: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.date) {
      toast.error("Please fill in your name, email, and preferred date.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success(
        `Your request for ${venueTitle} has been received! Our specialist will contact you soon.`
      );
      setForm({
        name: "",
        email: "",
        phone: "",
        date: "",
        guests: "20",
        notes: "",
      });
      onClose();
    }, 600);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={venueTitle || "Venue Reservation"}
      subtitle="DINING & EVENTS CONCIERGE"
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
              Full Name *
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
              className="w-full px-3.5 py-2.5 text-sm border border-valmont-sand rounded-sm focus:outline-none focus:border-valmont-burgundy"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
              Email Address *
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 text-sm border border-valmont-sand rounded-sm focus:outline-none focus:border-valmont-burgundy"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
              Phone
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+62 812..."
              className="w-full px-3.5 py-2.5 text-sm border border-valmont-sand rounded-sm focus:outline-none focus:border-valmont-burgundy"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
              Preferred Date *
            </label>
            <LuxuryDatePicker
              value={form.date}
              minDate={today}
              onChange={(val) => setForm({ ...form, date: val })}
              placeholder="Select date"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
              Est. Guests
            </label>
            <input
              type="number"
              min="1"
              max="400"
              value={form.guests}
              onChange={(e) => setForm({ ...form, guests: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm border border-valmont-sand rounded-sm focus:outline-none focus:border-valmont-burgundy"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
            Additional Notes
          </label>
          <textarea
            rows={3}
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Preferred timing, dietary preferences, AV requirements..."
            className="w-full px-3.5 py-2.5 text-sm border border-valmont-sand rounded-sm focus:outline-none focus:border-valmont-burgundy"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={loading}>
            <Send className="w-4 h-4" />
            {loading ? "Submitting..." : "Submit Request"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
