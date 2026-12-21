"use client";

import {
  BedDouble,
  CalendarCheck,
  TrendingUp,
  Globe,
  ArrowUpRight,
  Plus,
  RefreshCw,
} from "lucide-react";
import { formatIDR } from "@/utils/formatters";
import { CHANNEL_COLORS } from "@/data/adminData";

export default function DashboardTab({
  reservations,
  roomUnits,
  channels,
  onNavigateTab,
  onNewReservation,
}) {
  const occupiedCount = roomUnits.filter((r) => r.status === "Occupied").length;
  const occupancyPct = Math.round((occupiedCount / roomUnits.length) * 100);
  const totalRevenue = reservations
    .filter((r) => r.status !== "Cancelled")
    .reduce((sum, r) => sum + r.total, 0);

  const kpis = [
    {
      label: "Occupancy Rate",
      value: `${occupancyPct}%`,
      sub: `${occupiedCount} of ${roomUnits.length} rooms occupied`,
      icon: BedDouble,
      accent: "bg-valmont-burgundy/10 text-valmont-burgundy",
    },
    {
      label: "Active Reservations",
      value: reservations.filter((r) => r.status !== "Cancelled").length,
      sub: "Synced across 5 channels",
      icon: CalendarCheck,
      accent: "bg-emerald-100 text-emerald-700",
    },
    {
      label: "Projected Revenue",
      value: formatIDR(totalRevenue),
      sub: "+14.2% vs last month",
      icon: TrendingUp,
      accent: "bg-amber-100 text-amber-800",
    },
    {
      label: "Hostex Channels",
      value: `${channels.filter((c) => c.status === "Connected").length}/${channels.length}`,
      sub: "2-way real-time sync active",
      icon: Globe,
      accent: "bg-blue-100 text-blue-700",
    },
  ];

  const recentReservations = reservations.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Quick Action Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-sm border border-valmont-sand shadow-sm">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-valmont-charcoal">
            Good Afternoon, Front Office
          </h2>
          <p className="text-xs sm:text-sm text-valmont-slate mt-0.5">
            Real-time property overview, reservation tape chart, and Hostex OTA
            synchronization.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigateTab("hostex")}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider border border-valmont-sand bg-valmont-cream text-valmont-charcoal hover:border-valmont-burgundy rounded-sm transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-valmont-burgundy" />
            Hostex Sync
          </button>
          <button
            type="button"
            onClick={onNewReservation}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-valmont-burgundy hover:bg-valmont-burgundy-dark text-white rounded-sm transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            New Booking
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="bg-white p-5 rounded-sm border border-valmont-sand shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-valmont-slate">
                  {kpi.label}
                </span>
                <div className={`p-2 rounded-sm ${kpi.accent}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <p className="font-serif text-2xl sm:text-3xl font-bold text-valmont-charcoal mt-3">
                {kpi.value}
              </p>
              <p className="text-xs text-valmont-slate mt-1">{kpi.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Recent Bookings + Channel Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white p-5 rounded-sm border border-valmont-sand shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif text-xl font-semibold text-valmont-charcoal">
              Latest Reservations
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab("reservations")}
              className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-valmont-burgundy hover:underline cursor-pointer"
            >
              View All <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-valmont-sand text-valmont-slate uppercase tracking-wider">
                  <th className="py-2.5 pr-3">Guest</th>
                  <th className="py-2.5 px-3">Room</th>
                  <th className="py-2.5 px-3">Channel</th>
                  <th className="py-2.5 px-3">Dates</th>
                  <th className="py-2.5 pl-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-valmont-sand/60">
                {recentReservations.map((res) => {
                  const chStyle =
                    CHANNEL_COLORS[res.channel] || CHANNEL_COLORS.Direct;
                  return (
                    <tr key={res.id} className="hover:bg-valmont-cream/50">
                      <td className="py-3 pr-3 font-medium text-valmont-charcoal">
                        {res.guestName}
                        <span className="block text-[11px] text-valmont-slate font-normal">
                          {res.id}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-valmont-slate">
                        Room {res.roomUnit}
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={`px-2 py-0.5 rounded-sm text-[10px] font-semibold ${chStyle.badge}`}
                        >
                          {res.channel}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-valmont-slate whitespace-nowrap">
                        {res.checkIn} → {res.checkOut}
                      </td>
                      <td className="py-3 pl-3 text-right font-semibold text-valmont-charcoal">
                        {res.status}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-4 bg-white p-5 rounded-sm border border-valmont-sand shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif text-xl font-semibold text-valmont-charcoal">
              Hostex Channel Share
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab("calendar")}
              className="text-xs font-semibold uppercase tracking-wider text-valmont-burgundy hover:underline cursor-pointer"
            >
              Open Calendar
            </button>
          </div>
          <div className="space-y-3.5">
            {channels.map((ch) => {
              const totalCh = channels.reduce(
                (s, c) => s + c.bookingsThisMonth,
                0
              );
              const pct = Math.round((ch.bookingsThisMonth / totalCh) * 100);
              return (
                <div key={ch.id} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-valmont-charcoal truncate pr-2">
                      {ch.name}
                    </span>
                    <span className="text-valmont-slate shrink-0">
                      {ch.bookingsThisMonth} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 bg-valmont-cream rounded-full overflow-hidden">
                    <div
                      className="h-full bg-valmont-burgundy rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
