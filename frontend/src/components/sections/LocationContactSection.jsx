"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from "lucide-react";
import { useHotelContent } from "@/hooks/useHotelContent";
import { request } from "@/utils/request";
import { API_ENDPOINTS } from "@/utils/endpoints";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import LuxurySelect from "@/components/ui/LuxurySelect";

const INQUIRY_TOPIC_OPTIONS = [
  { value: "Room Reservation", label: "Room Reservation" },
  { value: "Grand Ballroom & Events", label: "Grand Ballroom & Events" },
  {
    value: "Dining & Rooftop Reservation",
    label: "Dining & Rooftop Reservation",
  },
  { value: "Corporate & Group Rates", label: "Corporate & Group Rates" },
  { value: "General Concierge", label: "General Concierge" },
];

export default function LocationContactSection() {
  const { hotelInfo } = useHotelContent();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Room Reservation",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }

    setLoading(true);
    try {
      await request.post(API_ENDPOINTS.CONTACT.SEND, form);
      toast.success(
        `Thank you, ${form.name}! Our concierge team will reply shortly.`
      );
      setForm({
        name: "",
        email: "",
        phone: "",
        subject: "Room Reservation",
        message: "",
      });
    } catch (err) {
      toast.error(err.message || "Failed to send inquiry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-valmont-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="LOCATION & CONCIERGE"
          title="Connect With The Valmont Hotel"
          description="Our 24-hour concierge desk is ready to assist with room reservations, airport transfers, private dining, and bespoke event planning."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Cards */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white p-7 rounded-sm border border-valmont-sand shadow-sm space-y-5">
              <h3 className="font-serif text-2xl font-semibold text-valmont-charcoal">
                Direct Concierge Desk
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-sm bg-valmont-burgundy/10 text-valmont-burgundy shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-valmont-charcoal">Address</p>
                    <p className="text-valmont-slate mt-0.5">
                      {hotelInfo.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-sm bg-valmont-burgundy/10 text-valmont-burgundy shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-valmont-charcoal">
                      Reservations & Front Desk
                    </p>
                    <p className="text-valmont-slate mt-0.5">{hotelInfo.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-sm bg-valmont-burgundy/10 text-valmont-burgundy shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-valmont-charcoal">Email</p>
                    <p className="text-valmont-slate mt-0.5">{hotelInfo.email}</p>
                    <p className="text-valmont-slate">{hotelInfo.eventsEmail}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-sm bg-valmont-burgundy/10 text-valmont-burgundy shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-valmont-charcoal">
                      Check-In / Check-Out
                    </p>
                    <p className="text-valmont-slate mt-0.5">
                      Check-in: {hotelInfo.checkInTime} • Check-out:{" "}
                      {hotelInfo.checkOutTime}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-valmont-sand">
                <a
                  href={`https://wa.me/${hotelInfo.whatsapp.replace("+", "")}?text=Hello%20The%20Valmont%20Hotel%2C%20I%20would%20like%20to%20inquire%20about%20a%20stay.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1F7A4C] hover:bg-[#17613B] text-white text-xs font-semibold uppercase tracking-widest rounded-sm transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Chat Concierge via WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-7 sm:p-9 rounded-sm border border-valmont-sand shadow-sm">
            <h3 className="font-serif text-2xl font-semibold text-valmont-charcoal mb-2">
              Send Us a Message
            </h3>
            <p className="text-sm text-valmont-slate mb-6">
              Have a special request, group booking inquiry, or airport transfer
              need? Leave us a note below.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full px-4 py-2.5 text-sm border border-valmont-sand rounded-sm bg-valmont-cream/40 focus:outline-none focus:border-valmont-burgundy"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 text-sm border border-valmont-sand rounded-sm bg-valmont-cream/40 focus:outline-none focus:border-valmont-burgundy"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+62 812 ..."
                    className="w-full px-4 py-2.5 text-sm border border-valmont-sand rounded-sm bg-valmont-cream/40 focus:outline-none focus:border-valmont-burgundy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1.5">
                    Inquiry Topic
                  </label>
                  <LuxurySelect
                    value={form.subject}
                    options={INQUIRY_TOPIC_OPTIONS}
                    onChange={(val) => setForm({ ...form, subject: val })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tell us about your preferred dates, room preferences, or special requests..."
                  className="w-full px-4 py-2.5 text-sm border border-valmont-sand rounded-sm bg-valmont-cream/40 focus:outline-none focus:border-valmont-burgundy"
                  required
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                disabled={loading}
                className="w-full sm:w-auto"
              >
                <Send className="w-4 h-4" />
                {loading ? "Sending Message..." : "Send Concierge Inquiry"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
