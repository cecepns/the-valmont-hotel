"use client";

import DatePicker from "react-datepicker";
import { Calendar } from "lucide-react";

function parseLocalDate(isoStr) {
  if (!isoStr) return null;
  const parts = isoStr.split("-").map(Number);
  if (parts.length !== 3) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function toISODate(date) {
  if (!date) return "";
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function LuxuryDatePicker({
  value,
  onChange,
  minDate,
  placeholder = "Select date",
  className = "",
}) {
  const selectedDate = parseLocalDate(value);
  const parsedMinDate = parseLocalDate(minDate);

  return (
    <div className={`relative w-full ${className}`}>
      <DatePicker
        selected={selectedDate}
        onChange={(date) => onChange(toISODate(date))}
        minDate={parsedMinDate || undefined}
        dateFormat="dd MMM yyyy"
        placeholderText={placeholder}
        popperPlacement="bottom-start"
        portalId="valmont-datepicker-portal"
        wrapperClassName="w-full"
        className="w-full pl-3.5 pr-9 py-2.5 text-sm border border-valmont-sand rounded-sm bg-valmont-cream/60 text-valmont-charcoal placeholder:text-valmont-slate/50 focus:outline-none focus:border-valmont-burgundy cursor-pointer transition-colors"
      />
      <Calendar className="w-4 h-4 text-valmont-burgundy/75 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
    </div>
  );
}
