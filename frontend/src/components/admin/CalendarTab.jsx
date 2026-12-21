"use client";

import { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight, Calendar as CalIcon, Plus } from "lucide-react";
import { CHANNEL_COLORS } from "@/data/adminData";

function buildDateRange(startOffset, count = 14) {
  const days = [];
  const todayStr = new Date().toISOString().split("T")[0];
  for (let i = 0; i < count; i += 1) {
    const d = new Date();
    d.setDate(d.getDate() + startOffset + i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const iso = `${y}-${m}-${day}`;
    days.push({
      iso,
      dayName: d.toLocaleDateString("en-US", { weekday: "short" }),
      dayNum: day,
      month: d.toLocaleDateString("en-US", { month: "short" }),
      isToday: iso === todayStr,
    });
  }
  return days;
}

export default function CalendarTab({
  roomUnits,
  reservations,
  onEditReservation,
  onCreateAtCell,
}) {
  const [startOffset, setStartOffset] = useState(-1);
  const days = useMemo(() => buildDateRange(startOffset, 12), [startOffset]);

  const activeBookings = reservations.filter((r) => r.status !== "Cancelled");

  const getBookingForCell = (unitNumber, dateIso) =>
    activeBookings.find(
      (b) =>
        b.roomUnit === unitNumber &&
        dateIso >= b.checkIn &&
        dateIso < b.checkOut
    );

  return (
    <div className="bg-white rounded-sm border border-valmont-sand shadow-sm p-5 space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-valmont-charcoal flex items-center gap-2">
            <CalIcon className="w-5 h-5 text-valmont-burgundy" />
            Reservation Tape Chart
          </h2>
          <p className="text-xs text-valmont-slate mt-0.5">
            Click any reservation block to edit, or click an empty cell to
            create a new booking.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStartOffset((prev) => prev - 7)}
            className="p-2 border border-valmont-sand rounded-sm hover:bg-valmont-cream cursor-pointer"
            aria-label="Previous week"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setStartOffset(-1)}
            className="px-3.5 py-2 text-xs font-semibold uppercase tracking-wider border border-valmont-sand rounded-sm hover:bg-valmont-cream cursor-pointer"
          >
            Today
          </button>
          <button
            type="button"
            onClick={() => setStartOffset((prev) => prev + 7)}
            className="p-2 border border-valmont-sand rounded-sm hover:bg-valmont-cream cursor-pointer"
            aria-label="Next week"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Channel Color Legend */}
      <div className="flex flex-wrap items-center gap-3 text-[11px]">
        {Object.entries(CHANNEL_COLORS).map(([channel, styles]) => (
          <span key={channel} className="inline-flex items-center gap-1.5">
            <span className={`w-3 h-3 rounded-sm ${styles.bg}`} />
            <span className="text-valmont-slate font-medium">{channel}</span>
          </span>
        ))}
      </div>

      {/* Scrollable Tape Chart Grid */}
      <div className="overflow-x-auto border border-valmont-sand rounded-sm">
        <table className="w-full min-w-[920px] border-collapse text-xs">
          <thead>
            <tr className="bg-valmont-cream border-b border-valmont-sand">
              <th className="sticky left-0 z-10 bg-valmont-cream px-3 py-3 text-left font-semibold text-valmont-charcoal border-r border-valmont-sand w-44">
                Room Unit
              </th>
              {days.map((d) => (
                <th
                  key={d.iso}
                  className={`px-2 py-2.5 text-center border-r last:border-r-0 border-valmont-sand min-w-[68px] ${
                    d.isToday ? "bg-valmont-burgundy/10" : ""
                  }`}
                >
                  <span className="block text-[10px] uppercase text-valmont-slate">
                    {d.dayName}
                  </span>
                  <span
                    className={`block text-sm font-bold ${
                      d.isToday
                        ? "text-valmont-burgundy"
                        : "text-valmont-charcoal"
                    }`}
                  >
                    {d.dayNum}
                  </span>
                  <span className="block text-[10px] text-valmont-slate">
                    {d.month}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-valmont-sand">
            {roomUnits.map((unit) => (
              <tr key={unit.id} className="hover:bg-valmont-cream/30">
                <td className="sticky left-0 z-10 bg-white px-3 py-3 border-r border-valmont-sand">
                  <p className="font-semibold text-valmont-charcoal">
                    Room {unit.number}
                  </p>
                  <p className="text-[11px] text-valmont-slate truncate">
                    {unit.typeName}
                  </p>
                </td>

                {days.map((d) => {
                  const booking = getBookingForCell(unit.number, d.iso);
                  const isCheckInDay = booking && booking.checkIn === d.iso;

                  if (booking) {
                    const chStyle =
                      CHANNEL_COLORS[booking.channel] || CHANNEL_COLORS.Direct;
                    return (
                      <td
                        key={d.iso}
                        className="p-1 border-r last:border-r-0 border-valmont-sand"
                      >
                        <button
                          type="button"
                          onClick={() => onEditReservation(booking)}
                          title={`${booking.guestName} (${booking.channel}) • ${booking.checkIn} to ${booking.checkOut}`}
                          className={`w-full h-9 px-1.5 rounded-sm text-left text-[10px] font-medium truncate transition-opacity hover:opacity-90 cursor-pointer ${chStyle.bg} ${chStyle.text}`}
                        >
                          {isCheckInDay || d.iso === days[0].iso
                            ? booking.guestName
                            : "•"}
                        </button>
                      </td>
                    );
                  }

                  return (
                    <td
                      key={d.iso}
                      className={`p-1 border-r last:border-r-0 border-valmont-sand ${
                        d.isToday ? "bg-valmont-burgundy/[0.03]" : ""
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onCreateAtCell(unit.number, d.iso)}
                        title={`Add booking for Room ${unit.number} on ${d.iso}`}
                        className="w-full h-9 rounded-sm flex items-center justify-center text-transparent hover:text-valmont-burgundy hover:bg-valmont-cream transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
