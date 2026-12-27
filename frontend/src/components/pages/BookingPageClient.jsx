"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Users,
  Info,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  CheckCircle2,
  Plus,
  Minus,
  Layers,
} from "lucide-react";
import { HOTEL_INFO } from "@/data/hotelData";
import { useHotelContent } from "@/hooks/useHotelContent";
import { request } from "@/utils/request";
import { API_ENDPOINTS } from "@/utils/endpoints";
import {
  formatIDR,
  calculateNights,
  getDefaultDates,
} from "@/utils/formatters";
import { useHotelActions } from "@/context/BookingContext";
import LuxuryDatePicker from "@/components/ui/LuxuryDatePicker";
import LuxurySelect from "@/components/ui/LuxurySelect";
import Button from "@/components/ui/Button";

const STEPS = [
  { id: 1, label: "01. CHOOSE DATES & ROOM" },
  { id: 2, label: "02. ENHANCE YOUR STAY" },
  { id: 3, label: "03. BOOKING INFORMATION" },
  { id: 4, label: "04. CONFIRMATION" },
];

const ADDONS = [
  {
    id: "airport-transfer",
    name: "Private Airport Chauffeur Transfer",
    description: "Seamless one-way private MPV pickup with welcome cold towel & refreshments.",
    price: 350000,
    image: "/images/parking/parking-1.jpeg",
  },
  {
    id: "rooftop-sunset",
    name: "Sky Terrace Sunset Experience for Two",
    description: "Two signature artisanal mocktails & highland tapas platter at golden hour.",
    price: 280000,
    image: "/images/rooftop/rooftop-1.jpeg",
  },
  {
    id: "romantic-setup",
    name: "Valmont Suite Floral & Patisserie Welcome",
    description: "Handcrafted French pastries, seasonal fruits, and romantic petal turndown.",
    price: 420000,
    image: "/images/suite/suite-2.jpeg",
  },
  {
    id: "late-checkout",
    name: "Guaranteed Late Check-Out (15:00 WIB)",
    description: "Unwind longer with extended room access until 15:00 WIB on departure day.",
    price: 300000,
    image: "/images/lobby/lobby-1.jpeg",
  },
];

const GUEST_OPTIONS = [
  { value: 1, label: "1 Adult" },
  { value: 2, label: "2 Adults" },
  { value: 3, label: "3 Adults" },
  { value: 4, label: "4 Adults" },
];

const ROOM_COUNT_OPTIONS = [
  { value: 1, label: "1 Room" },
  { value: 2, label: "2 Rooms" },
  { value: 3, label: "3 Rooms" },
];

const ARRIVAL_TIME_OPTIONS = [
  { value: "14:00 - 16:00 WIB", label: "14:00 – 16:00 WIB (Standard)" },
  { value: "16:00 - 19:00 WIB", label: "16:00 – 19:00 WIB (Evening)" },
  { value: "19:00 - 22:00 WIB", label: "19:00 – 22:00 WIB (Late Arrival)" },
  { value: "After 22:00 WIB", label: "After 22:00 WIB (Midnight Desk)" },
];

function formatDateBox(iso) {
  if (!iso) return { day: "--", sub: "Select Date" };
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return {
    day: String(d).padStart(2, "0"),
    sub: date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      year: "numeric",
    }),
  };
}

export default function BookingPageClient() {
  const { rooms: liveRooms } = useHotelContent();
  const { bookingState, updateBooking, openRoomDetail } = useHotelActions();
  const { today } = getDefaultDates();

  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [assignedUnit, setAssignedUnit] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [includeTaxInCards, setIncludeTaxInCards] = useState(false);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [promoOpen, setPromoOpen] = useState(Boolean(bookingState.promoCode));
  const [promoInput, setPromoInput] = useState(bookingState.promoCode || "");
  const [guestInfo, setGuestInfo] = useState({
    fullName: "",
    email: "",
    phone: "",
    arrivalTime: "14:00 - 16:00 WIB",
    specialRequest: "",
  });
  const [bookingRef, setBookingRef] = useState("");

  const selectedRoom = useMemo(
    () =>
      liveRooms.find((r) => r.id === bookingState.selectedRoomId) ||
      liveRooms[0],
    [liveRooms, bookingState.selectedRoomId]
  );

  const filteredRooms = useMemo(() => {
    if (categoryFilter === "ALL") return liveRooms;
    return liveRooms.filter(
      (r) => r.category.toUpperCase() === categoryFilter
    );
  }, [liveRooms, categoryFilter]);

  const nights = calculateNights(bookingState.checkIn, bookingState.checkOut);
  const roomSubtotal =
    selectedRoom.pricePerNight * nights * bookingState.rooms;

  const addonsTotal = useMemo(
    () =>
      ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
        (sum, a) => sum + a.price,
        0
      ),
    [selectedAddons]
  );

  const activePromo = bookingState.promoCode?.trim().toUpperCase() || "";
  const promoRate =
    activePromo === "VALMONT15"
      ? 0.15
      : activePromo === "SUITEVIP" || activePromo === "EXECBIZ"
      ? 0.1
      : 0;

  const discount = Math.round(roomSubtotal * promoRate);
  const taxableBase = roomSubtotal - discount + addonsTotal;
  const taxAndService = Math.round(taxableBase * 0.11);
  const grandTotal = taxableBase + taxAndService;

  const checkInBox = formatDateBox(bookingState.checkIn);
  const checkOutBox = formatDateBox(bookingState.checkOut);

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    updateBooking({ promoCode: code });
    if (!code) {
      toast("Promo code cleared.");
      return;
    }
    if (["VALMONT15", "SUITEVIP", "EXECBIZ"].includes(code)) {
      toast.success(`Promo code "${code}" applied!`);
    } else {
      toast.error("Promo code not recognized. Try VALMONT15 or SUITEVIP.");
    }
  };

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (
      !guestInfo.fullName.trim() ||
      !guestInfo.email.trim() ||
      !guestInfo.phone.trim()
    ) {
      toast.error("Please fill in your full name, email, and phone number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await request.post(API_ENDPOINTS.BOOKINGS.CREATE, {
        roomTypeId: selectedRoom.id,
        checkIn: bookingState.checkIn,
        checkOut: bookingState.checkOut,
        adults: bookingState.adults,
        roomsCount: bookingState.rooms,
        promoCode: bookingState.promoCode,
        addons: selectedAddons,
        fullName: guestInfo.fullName,
        email: guestInfo.email,
        phone: guestInfo.phone,
        arrivalTime: guestInfo.arrivalTime,
        specialRequest: guestInfo.specialRequest,
      });

      const code = res?.data?.id || "VLM-CONFIRMED";
      setBookingRef(code);
      setAssignedUnit(res?.data?.roomUnit || "");
      setStep(4);
      toast.success(`Reservation confirmed! Reference: ${code}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      toast.error(err.message || "Failed to submit reservation.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Compact Dark Header Strip for Fixed Navbar Contrast */}
      <div className="bg-valmont-charcoal pt-28 pb-8 px-4 sm:px-6 lg:px-8 border-b border-valmont-gold/25">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-valmont-gold-light">
              DIRECT RESERVATION ENGINE
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-white mt-1">
              Book Your Stay at {HOTEL_INFO.name}
            </h1>
          </div>
          <p className="text-xs text-white/70">
            Best Rate Guarantee • Complimentary Breakfast Included
          </p>
        </div>
      </div>

      {/* 4-Step Progress Bar (Reference Style) */}
      <div className="border-b border-valmont-sand bg-valmont-cream/60 sticky top-[68px] z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-6 sm:gap-10 min-w-max">
            {STEPS.map((item) => {
              const isActive = step === item.id;
              const isCompleted = step > item.id && step < 4;
              const canClick = item.id < step && step < 4;

              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={!canClick}
                  onClick={() => canClick && setStep(item.id)}
                  className={`py-4 text-xs font-semibold uppercase tracking-[0.16em] border-b-2 transition-all whitespace-nowrap ${
                    isActive
                      ? "border-valmont-burgundy text-valmont-charcoal"
                      : isCompleted
                      ? "border-transparent text-valmont-burgundy hover:text-valmont-burgundy-dark cursor-pointer"
                      : "border-transparent text-valmont-slate/50 cursor-default"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main 2-Column Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT COLUMN (Steps 1 - 4) */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  {/* Step 1A: Interactive Date & Guest Selector */}
                  <div className="p-5 sm:p-6 bg-valmont-cream rounded-sm border border-valmont-sand">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-valmont-burgundy mb-4">
                      Select Your Stay Dates & Guests
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div>
                        <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-valmont-slate mb-1.5">
                          <Calendar className="w-3.5 h-3.5 text-valmont-burgundy" />
                          Check-In
                        </label>
                        <LuxuryDatePicker
                          value={bookingState.checkIn}
                          minDate={today}
                          onChange={(val) => updateBooking({ checkIn: val })}
                        />
                      </div>
                      <div>
                        <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-valmont-slate mb-1.5">
                          <Calendar className="w-3.5 h-3.5 text-valmont-burgundy" />
                          Check-Out
                        </label>
                        <LuxuryDatePicker
                          value={bookingState.checkOut}
                          minDate={bookingState.checkIn || today}
                          onChange={(val) => updateBooking({ checkOut: val })}
                        />
                      </div>
                      <div>
                        <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-valmont-slate mb-1.5">
                          <Users className="w-3.5 h-3.5 text-valmont-burgundy" />
                          Adults
                        </label>
                        <LuxurySelect
                          value={bookingState.adults}
                          options={GUEST_OPTIONS}
                          onChange={(val) =>
                            updateBooking({ adults: Number(val) })
                          }
                        />
                      </div>
                      <div>
                        <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-valmont-slate mb-1.5">
                          <Layers className="w-3.5 h-3.5 text-valmont-burgundy" />
                          Rooms
                        </label>
                        <LuxurySelect
                          value={bookingState.rooms}
                          options={ROOM_COUNT_OPTIONS}
                          onChange={(val) =>
                            updateBooking({ rooms: Number(val) })
                          }
                        />
                      </div>
                    </div>
                  </div>

                  {/* Step 1B: Filter & Rating Bar (Matching Reference) */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-valmont-sand">
                    <div className="flex items-center gap-2 text-sm text-valmont-charcoal">
                      <span>Guest Rating</span>
                      <span className="font-serif text-xl italic font-semibold border-b border-valmont-charcoal">
                        9.8/10
                      </span>
                    </div>

                    <div className="inline-flex border border-valmont-sand rounded-sm overflow-hidden">
                      {["ALL", "ROOMS", "DELUXE", "SUITES"].map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setCategoryFilter(cat)}
                          className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                            categoryFilter === cat
                              ? "bg-valmont-cream text-valmont-burgundy border-b-2 border-valmont-burgundy"
                              : "bg-white text-valmont-slate hover:text-valmont-charcoal"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    <label className="flex items-center gap-2 text-xs text-valmont-slate cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={includeTaxInCards}
                        onChange={(e) => setIncludeTaxInCards(e.target.checked)}
                        className="w-4 h-4 accent-valmont-burgundy rounded-sm"
                      />
                      Show rates inclusive of taxes
                    </label>
                  </div>

                  {/* Step 1C: 2-Column Room Selection Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {filteredRooms.map((room) => {
                      const isSelected = bookingState.selectedRoomId === room.id;
                      const displayRate = includeTaxInCards
                        ? Math.round(room.pricePerNight * 1.11)
                        : room.pricePerNight;

                      return (
                        <article
                          key={room.id}
                          className={`flex flex-col justify-between pb-6 border-b transition-all ${
                            isSelected
                              ? "border-valmont-burgundy"
                              : "border-valmont-sand"
                          }`}
                        >
                          <div>
                            <div className="relative aspect-[16/10] overflow-hidden bg-valmont-charcoal group">
                              <Image
                                src={room.images[0]}
                                alt={room.name}
                                fill
                                sizes="(max-width: 768px) 100vw, 40vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                              />
                              <button
                                type="button"
                                onClick={() => openRoomDetail(room)}
                                aria-label={`View gallery for ${room.name}`}
                                className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white text-valmont-charcoal rounded-sm shadow-sm transition-colors cursor-pointer"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                              {isSelected && (
                                <span className="absolute top-3 left-3 px-3 py-1 bg-valmont-burgundy text-white text-[10px] font-semibold uppercase tracking-widest">
                                  Selected
                                </span>
                              )}
                            </div>

                            <h2 className="font-serif text-xl font-semibold uppercase tracking-[0.06em] text-valmont-charcoal mt-4">
                              {room.name}
                            </h2>
                            <p className="text-xs text-valmont-slate mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                              <span>{room.size}</span>
                              <span className="text-valmont-sand">|</span>
                              <span>Up to {room.maxGuests} Guests</span>
                              <span className="text-valmont-sand">|</span>
                              <span>{room.view}</span>
                            </p>
                          </div>

                          <div className="mt-6 flex items-end justify-between gap-3">
                            <div>
                              <p className="text-[10px] uppercase tracking-[0.18em] text-valmont-slate">
                                FROM
                              </p>
                              <p className="text-lg font-bold text-valmont-charcoal">
                                {formatIDR(displayRate)}
                              </p>
                              <p className="text-[11px] text-valmont-slate mt-0.5">
                                {includeTaxInCards
                                  ? "Taxes & Fees inclusive"
                                  : "Rates are Taxes & Fees exclusive"}
                              </p>
                            </div>

                            <div className="flex items-center gap-2.5">
                              <button
                                type="button"
                                onClick={() => openRoomDetail(room)}
                                aria-label="Room info"
                                className="p-2 rounded-full border border-valmont-sand text-valmont-slate hover:border-valmont-burgundy hover:text-valmont-burgundy transition-colors cursor-pointer"
                              >
                                <Info className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  updateBooking({ selectedRoomId: room.id });
                                  toast.success(`${room.name} selected`);
                                }}
                                className={`px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                                  isSelected
                                    ? "bg-valmont-burgundy text-white"
                                    : "bg-valmont-charcoal text-white hover:bg-valmont-burgundy"
                                }`}
                              >
                                {isSelected ? "Selected" : "Select"}
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-valmont-charcoal">
                      Enhance Your Stay
                    </h2>
                    <p className="text-sm text-valmont-slate mt-1">
                      Curate bespoke experiences to elevate your arrival and stay
                      at The Valmont Hotel.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {ADDONS.map((addon) => {
                      const added = selectedAddons.includes(addon.id);
                      return (
                        <div
                          key={addon.id}
                          className={`flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-sm border transition-all ${
                            added
                              ? "border-valmont-burgundy bg-valmont-cream/60"
                              : "border-valmont-sand bg-white"
                          }`}
                        >
                          <div className="flex items-center gap-4">
                            <div className="relative w-24 h-20 rounded-sm overflow-hidden shrink-0">
                              <Image
                                src={addon.image}
                                alt={addon.name}
                                fill
                                sizes="96px"
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <h3 className="font-serif text-lg font-semibold text-valmont-charcoal">
                                {addon.name}
                              </h3>
                              <p className="text-xs text-valmont-slate mt-1 max-w-md">
                                {addon.description}
                              </p>
                              <p className="text-sm font-semibold text-valmont-burgundy mt-1.5">
                                {formatIDR(addon.price)}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleAddon(addon.id)}
                            className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] rounded-none shrink-0 flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                              added
                                ? "bg-valmont-burgundy text-white"
                                : "border border-valmont-charcoal text-valmont-charcoal hover:bg-valmont-charcoal hover:text-white"
                            }`}
                          >
                            {added ? (
                              <>
                                <Minus className="w-3.5 h-3.5" /> Remove
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" /> Add
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <Button variant="ghost" onClick={() => setStep(1)}>
                      <ChevronLeft className="w-4 h-4" />
                      Back to Rooms
                    </Button>
                    <Button variant="primary" onClick={() => setStep(3)}>
                      Continue to Guest Info
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                >
                  <form onSubmit={handleConfirmBooking} className="space-y-6">
                    <div>
                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-valmont-charcoal">
                        Guest & Booking Information
                      </h2>
                      <p className="text-sm text-valmont-slate mt-1">
                        Enter the primary guest details for your reservation
                        confirmation.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={guestInfo.fullName}
                          onChange={(e) =>
                            setGuestInfo({
                              ...guestInfo,
                              fullName: e.target.value,
                            })
                          }
                          placeholder="e.g. Alexander Wijaya"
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
                          value={guestInfo.email}
                          onChange={(e) =>
                            setGuestInfo({
                              ...guestInfo,
                              email: e.target.value,
                            })
                          }
                          placeholder="you@example.com"
                          className="w-full px-4 py-2.5 text-sm border border-valmont-sand rounded-sm bg-valmont-cream/40 focus:outline-none focus:border-valmont-burgundy"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1.5">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          value={guestInfo.phone}
                          onChange={(e) =>
                            setGuestInfo({
                              ...guestInfo,
                              phone: e.target.value,
                            })
                          }
                          placeholder="+62 812 ..."
                          className="w-full px-4 py-2.5 text-sm border border-valmont-sand rounded-sm bg-valmont-cream/40 focus:outline-none focus:border-valmont-burgundy"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1.5">
                          Estimated Arrival Time
                        </label>
                        <LuxurySelect
                          value={guestInfo.arrivalTime}
                          options={ARRIVAL_TIME_OPTIONS}
                          onChange={(val) =>
                            setGuestInfo({ ...guestInfo, arrivalTime: val })
                          }
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1.5">
                        Special Requests (Optional)
                      </label>
                      <textarea
                        rows={3}
                        value={guestInfo.specialRequest}
                        onChange={(e) =>
                          setGuestInfo({
                            ...guestInfo,
                            specialRequest: e.target.value,
                          })
                        }
                        placeholder="High floor mountain view, non-allergenic pillows, honeymoon arrangement..."
                        className="w-full px-4 py-2.5 text-sm border border-valmont-sand rounded-sm bg-valmont-cream/40 focus:outline-none focus:border-valmont-burgundy"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <Button variant="ghost" onClick={() => setStep(2)}>
                        <ChevronLeft className="w-4 h-4" />
                        Back to Enhancements
                      </Button>
                      <Button type="submit" variant="primary" size="lg" disabled={submitting}>
                        {submitting ? "Confirming..." : "Complete Reservation"}
                      </Button>
                    </div>
                  </form>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 sm:p-10 bg-valmont-cream rounded-sm border border-valmont-sand text-center space-y-5"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-valmont-burgundy">
                      RESERVATION CONFIRMED
                    </p>
                    <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-valmont-charcoal mt-1">
                      We Look Forward to Welcoming You
                    </h2>
                  </div>

                  <div className="inline-block px-6 py-3 bg-white border border-valmont-sand rounded-sm">
                    <p className="text-[11px] uppercase tracking-widest text-valmont-slate">
                      Booking Reference
                    </p>
                    <p className="font-mono text-2xl font-bold text-valmont-burgundy mt-0.5">
                      {bookingRef}
                    </p>
                  </div>

                  <p className="text-sm text-valmont-slate max-w-lg mx-auto leading-relaxed">
                    Thank you, <strong>{guestInfo.fullName}</strong>. Your stay in{" "}
                    <strong>{selectedRoom.name}</strong>
                    {assignedUnit ? ` (Room ${assignedUnit})` : ""} ({nights} night
                    {nights > 1 ? "s" : ""}, {checkInBox.day} {checkInBox.sub} –{" "}
                    {checkOutBox.day} {checkOutBox.sub}) is confirmed. A copy of
                    your itinerary has been sent to{" "}
                    <strong>{guestInfo.email}</strong>.
                  </p>

                  <div className="pt-4 flex flex-wrap justify-center gap-4">
                    <Link href="/">
                      <Button variant="primary">Return to Homepage</Button>
                    </Link>
                    <Link href="/rooms">
                      <Button variant="outline">Explore More Rooms</Button>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT COLUMN: Sticky Reservation Cart Summary (Matching Reference) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[132px] border border-valmont-sand bg-white shadow-sm">
            {/* Check-In / Check-Out Large Display */}
            <div className="grid grid-cols-2 border-b border-valmont-sand">
              <div className="p-5 text-center border-r border-valmont-sand">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-valmont-slate">
                  CHECK IN
                </p>
                <p className="font-serif text-3xl font-bold text-valmont-charcoal mt-1">
                  {checkInBox.day}
                </p>
                <p className="text-xs text-valmont-slate mt-0.5">
                  {checkInBox.sub}
                </p>
              </div>
              <div className="p-5 text-center">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-valmont-slate">
                  CHECK OUT
                </p>
                <p className="font-serif text-3xl font-bold text-valmont-charcoal mt-1">
                  {checkOutBox.day}
                </p>
                <p className="text-xs text-valmont-slate mt-0.5">
                  {checkOutBox.sub}
                </p>
              </div>
            </div>

            {/* Selected Room & Guest Summary */}
            <div className="p-5 space-y-4 border-b border-valmont-sand">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-valmont-charcoal">
                    ROOM 1 • {nights} NIGHT{nights > 1 ? "S" : ""}
                  </p>
                  <p className="text-xs text-valmont-slate mt-0.5">
                    {bookingState.adults} Adult
                    {bookingState.adults > 1 ? "s" : ""} • {bookingState.rooms}{" "}
                    Room{bookingState.rooms > 1 ? "s" : ""}
                  </p>
                </div>
                {step > 1 && step < 4 && (
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-[11px] font-semibold uppercase tracking-wider text-valmont-burgundy hover:underline cursor-pointer"
                  >
                    Change
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3 p-3 bg-valmont-cream/70 rounded-sm border border-valmont-sand/70">
                <div className="relative w-16 h-14 rounded-sm overflow-hidden shrink-0">
                  <Image
                    src={selectedRoom.images[0]}
                    alt={selectedRoom.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-serif text-base font-semibold text-valmont-charcoal truncate">
                    {selectedRoom.name}
                  </p>
                  <p className="text-xs text-valmont-burgundy font-medium">
                    {formatIDR(selectedRoom.pricePerNight)} / night
                  </p>
                </div>
              </div>

              {selectedAddons.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-valmont-slate">
                    Enhancements
                  </p>
                  {ADDONS.filter((a) => selectedAddons.includes(a.id)).map(
                    (a) => (
                      <div
                        key={a.id}
                        className="flex justify-between text-xs text-valmont-charcoal"
                      >
                        <span className="truncate pr-2 flex items-center gap-1">
                          <Check className="w-3 h-3 text-valmont-gold shrink-0" />
                          {a.name}
                        </span>
                        <span className="shrink-0 font-medium">
                          {formatIDR(a.price)}
                        </span>
                      </div>
                    )
                  )}
                </div>
              )}
            </div>

            {/* Collapsible Promo Code (Matching Reference Bottom Bar) */}
            {step < 4 && (
              <div className="border-b border-valmont-sand">
                <button
                  type="button"
                  onClick={() => setPromoOpen(!promoOpen)}
                  className="w-full px-5 py-3.5 flex items-center justify-between text-sm font-semibold text-valmont-charcoal hover:bg-valmont-cream/50 transition-colors cursor-pointer"
                >
                  <span>Promo code</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      promoOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {promoOpen && (
                  <form
                    onSubmit={handleApplyPromo}
                    className="px-5 pb-4 flex gap-2"
                  >
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) =>
                        setPromoInput(e.target.value.toUpperCase())
                      }
                      placeholder="e.g. VALMONT15"
                      className="flex-1 px-3 py-2 text-xs border border-valmont-sand rounded-sm focus:outline-none focus:border-valmont-burgundy"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-valmont-charcoal text-white text-xs font-semibold uppercase tracking-wider hover:bg-valmont-burgundy transition-colors cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* Price Breakdown & Next Step CTA */}
            <div className="p-5 space-y-2.5 text-sm">
              <div className="flex justify-between text-valmont-slate text-xs">
                <span>
                  Room ({nights} night{nights > 1 ? "s" : ""} ×{" "}
                  {bookingState.rooms})
                </span>
                <span>{formatIDR(roomSubtotal)}</span>
              </div>
              {addonsTotal > 0 && (
                <div className="flex justify-between text-valmont-slate text-xs">
                  <span>Enhancements</span>
                  <span>{formatIDR(addonsTotal)}</span>
                </div>
              )}
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700 text-xs font-medium">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    Promo ({activePromo})
                  </span>
                  <span>-{formatIDR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-valmont-slate text-xs">
                <span>Taxes & Service (11%)</span>
                <span>{formatIDR(taxAndService)}</span>
              </div>

              <div className="flex justify-between items-baseline pt-3 border-t border-valmont-sand">
                <span className="text-xs font-semibold uppercase tracking-wider text-valmont-charcoal">
                  Total Stay
                </span>
                <span className="font-serif text-2xl font-bold text-valmont-burgundy">
                  {formatIDR(grandTotal)}
                </span>
              </div>

              {step === 1 && (
                <Button
                  variant="primary"
                  className="w-full mt-3"
                  onClick={() => {
                    setStep(2);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  Continue to Enhancements
                  <ChevronRight className="w-4 h-4" />
                </Button>
              )}

              {step === 2 && (
                <Button
                  variant="primary"
                  className="w-full mt-3"
                  onClick={() => {
                    setStep(3);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  Proceed to Guest Info
                  <ChevronRight className="w-4 h-4" />
                </Button>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
