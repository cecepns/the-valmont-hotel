"use client";

import { useState, useMemo, useEffect } from "react";
import { Search, Plus, Pencil, Trash2, CalendarX2 } from "lucide-react";
import { useDebounce } from "@/hooks/useDebounce";
import { formatIDR } from "@/utils/formatters";
import { CHANNEL_COLORS } from "@/data/adminData";
import LuxurySelect from "@/components/ui/LuxurySelect";
import AdminPagination from "@/components/admin/AdminPagination";

const CHANNEL_FILTER_OPTIONS = [
  { value: "ALL", label: "All Channels" },
  { value: "Direct", label: "Direct Website" },
  { value: "Booking.com", label: "Booking.com" },
  { value: "Agoda", label: "Agoda" },
  { value: "Airbnb", label: "Airbnb" },
  { value: "Traveloka", label: "Traveloka" },
];

const STATUS_FILTER_OPTIONS = [
  { value: "ALL", label: "All Statuses" },
  { value: "Confirmed", label: "Confirmed" },
  { value: "Checked In", label: "Checked In" },
  { value: "Pending", label: "Pending" },
  { value: "Checked Out", label: "Checked Out" },
  { value: "Cancelled", label: "Cancelled" },
];

export default function ReservationsTab({
  reservations,
  onNewReservation,
  onEditReservation,
  onDeleteReservation,
}) {
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 300);
  const [channelFilter, setChannelFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, channelFilter, statusFilter, limit]);

  const filtered = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    return reservations.filter((item) => {
      const matchesSearch =
        !q ||
        item.guestName.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.roomUnit.toLowerCase().includes(q) ||
        item.roomType.toLowerCase().includes(q);

      const matchesChannel =
        channelFilter === "ALL" || item.channel === channelFilter;
      const matchesStatus =
        statusFilter === "ALL" || item.status === statusFilter;

      return matchesSearch && matchesChannel && matchesStatus;
    });
  }, [reservations, debouncedSearch, channelFilter, statusFilter]);

  const paginated = useMemo(() => {
    const start = (page - 1) * limit;
    return filtered.slice(start, start + limit);
  }, [filtered, page, limit]);

  return (
    <div className="bg-white rounded-sm border border-valmont-sand shadow-sm p-5 space-y-5">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-valmont-charcoal">
            All Reservations
          </h2>
          <p className="text-xs text-valmont-slate mt-0.5">
            Search, filter, create, edit, or cancel reservations across direct &
            Hostex OTA channels.
          </p>
        </div>

        <button
          type="button"
          onClick={onNewReservation}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-valmont-burgundy hover:bg-valmont-burgundy-dark text-white text-xs font-semibold uppercase tracking-widest rounded-sm transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          New Reservation
        </button>
      </div>

      {/* Search (300ms debounce) & Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="sm:col-span-2 relative">
          <Search className="w-4 h-4 text-valmont-slate absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search guest name, booking ID, or room..."
            className="w-full pl-10 pr-4 py-2.5 text-sm border border-valmont-sand rounded-sm bg-valmont-cream/40 focus:outline-none focus:border-valmont-burgundy"
          />
        </div>
        <LuxurySelect
          value={channelFilter}
          options={CHANNEL_FILTER_OPTIONS}
          onChange={setChannelFilter}
        />
        <LuxurySelect
          value={statusFilter}
          options={STATUS_FILTER_OPTIONS}
          onChange={setStatusFilter}
        />
      </div>

      {/* Table or Empty State */}
      {paginated.length === 0 ? (
        <div className="py-16 text-center space-y-3 border border-dashed border-valmont-sand rounded-sm">
          <CalendarX2 className="w-10 h-10 text-valmont-slate/50 mx-auto" />
          <p className="font-serif text-xl text-valmont-charcoal">
            No matching reservations found
          </p>
          <p className="text-xs text-valmont-slate">
            Try clearing your search filter or create a new reservation.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-valmont-sand text-valmont-slate uppercase tracking-wider bg-valmont-cream/60">
                <th className="py-3 px-3">Booking ID</th>
                <th className="py-3 px-3">Guest</th>
                <th className="py-3 px-3">Room</th>
                <th className="py-3 px-3">Channel</th>
                <th className="py-3 px-3">Stay Dates</th>
                <th className="py-3 px-3">Total</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-valmont-sand/70">
              {paginated.map((item) => {
                const chStyle =
                  CHANNEL_COLORS[item.channel] || CHANNEL_COLORS.Direct;
                return (
                  <tr key={item.id} className="hover:bg-valmont-cream/40">
                    <td className="py-3 px-3 font-mono font-semibold text-valmont-burgundy">
                      {item.id}
                    </td>
                    <td className="py-3 px-3">
                      <p className="font-semibold text-valmont-charcoal">
                        {item.guestName}
                      </p>
                      <p className="text-[11px] text-valmont-slate">
                        {item.email}
                      </p>
                    </td>
                    <td className="py-3 px-3 text-valmont-charcoal">
                      <span className="font-medium">Room {item.roomUnit}</span>
                      <span className="block text-[11px] text-valmont-slate">
                        {item.roomType}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`px-2 py-0.5 rounded-sm text-[10px] font-semibold ${chStyle.badge}`}
                      >
                        {item.channel}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-valmont-slate whitespace-nowrap">
                      {item.checkIn} → {item.checkOut}
                    </td>
                    <td className="py-3 px-3 font-semibold text-valmont-charcoal whitespace-nowrap">
                      {formatIDR(item.total)}
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`px-2 py-0.5 rounded-sm text-[10px] font-semibold ${
                          item.status === "Checked In"
                            ? "bg-emerald-100 text-emerald-800"
                            : item.status === "Confirmed"
                            ? "bg-blue-100 text-blue-800"
                            : item.status === "Pending"
                            ? "bg-amber-100 text-amber-800"
                            : item.status === "Cancelled"
                            ? "bg-rose-100 text-rose-800"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onEditReservation(item)}
                          aria-label={`Edit ${item.id}`}
                          className="p-1.5 rounded-sm text-valmont-slate hover:bg-valmont-cream hover:text-valmont-burgundy transition-colors cursor-pointer"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteReservation(item)}
                          aria-label={`Delete ${item.id}`}
                          className="p-1.5 rounded-sm text-valmont-slate hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <AdminPagination
        page={page}
        limit={limit}
        total={filtered.length}
        onPageChange={setPage}
        onLimitChange={setLimit}
      />
    </div>
  );
}
