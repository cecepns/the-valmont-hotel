"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Menu, Globe, Bell } from "lucide-react";
import {
  ROOM_UNITS,
  INITIAL_RESERVATIONS,
  INITIAL_HOSTEX_CHANNELS,
  INITIAL_HOSTEX_LOGS,
} from "@/data/adminData";
import { getDefaultDates } from "@/utils/formatters";
import AdminSidebar from "@/components/admin/AdminSidebar";
import DashboardTab from "@/components/admin/DashboardTab";
import CalendarTab from "@/components/admin/CalendarTab";
import ReservationsTab from "@/components/admin/ReservationsTab";
import RoomsInventoryTab from "@/components/admin/RoomsInventoryTab";
import HostexIntegrationTab from "@/components/admin/HostexIntegrationTab";
import ReservationFormModal from "@/components/admin/ReservationFormModal";
import ConfirmModal from "@/components/admin/ConfirmModal";

const TAB_TITLES = {
  dashboard: "Hotel Operations Overview",
  calendar: "Reservation Calendar (Tape Chart)",
  reservations: "Reservations Management",
  rooms: "Rooms & Housekeeping",
  hostex: "Hostex Channel Manager",
};

export default function AdminDashboardClient() {
  const { checkIn, checkOut } = getDefaultDates();

  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [reservations, setReservations] = useState(INITIAL_RESERVATIONS);
  const [roomUnits, setRoomUnits] = useState(ROOM_UNITS);
  const [channels, setChannels] = useState(INITIAL_HOSTEX_CHANNELS);
  const [logs, setLogs] = useState(INITIAL_HOSTEX_LOGS);

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingReservation, setEditingReservation] = useState(null);
  const [deletingTarget, setDeletingTarget] = useState(null);

  const addHostexLog = (channel, event) => {
    const now = new Date().toTimeString().slice(0, 8);
    setLogs((prev) => [
      { id: `log-${Date.now()}`, time: now, channel, event, type: "success" },
      ...prev,
    ]);
  };

  const handleOpenNew = (presetRoom = "101", presetCheckIn = checkIn) => {
    const nextDay = new Date(presetCheckIn);
    nextDay.setDate(nextDay.getDate() + 2);
    const outIso = nextDay.toISOString().split("T")[0];

    setEditingReservation({
      roomUnit: presetRoom,
      checkIn: presetCheckIn,
      checkOut: presetCheckIn === checkIn ? checkOut : outIso,
      channel: "Direct",
      status: "Confirmed",
      guests: 2,
    });
    setFormModalOpen(true);
  };

  const handleOpenEdit = (reservation) => {
    setEditingReservation(reservation);
    setFormModalOpen(true);
  };

  const handleSaveReservation = (payload, isEdit) => {
    if (isEdit) {
      setReservations((prev) =>
        prev.map((r) => (r.id === payload.id ? payload : r))
      );
      toast.success(`Reservation ${payload.id} updated & pushed to Hostex.`);
      addHostexLog(
        payload.channel,
        `Updated reservation #${payload.id} for ${payload.guestName}`
      );
    } else {
      setReservations((prev) => [payload, ...prev]);
      toast.success(`Reservation ${payload.id} created & synced via Hostex.`);
      addHostexLog(
        payload.channel,
        `New reservation #${payload.id} pushed to Hostex inventory`
      );
    }
  };

  const handleDeleteConfirm = () => {
    if (!deletingTarget) return;
    setReservations((prev) => prev.filter((r) => r.id !== deletingTarget.id));
    toast.success(`Reservation ${deletingTarget.id} deleted.`);
    addHostexLog(
      deletingTarget.channel,
      `Released Room ${deletingTarget.roomUnit} after deleting #${deletingTarget.id}`
    );
    setDeletingTarget(null);
  };

  const handleUpdateUnitStatus = (unitId, newStatus) => {
    setRoomUnits((prev) =>
      prev.map((u) => (u.id === unitId ? { ...u, status: newStatus } : u))
    );
  };

  const handleSyncChannel = (channelId) => {
    setChannels((prev) =>
      prev.map((c) => (c.id === channelId ? { ...c, lastSync: "Just now" } : c))
    );
    const ch = channels.find((c) => c.id === channelId);
    if (ch) {
      addHostexLog(ch.name, "Manual availability & rate parity sync completed");
    }
  };

  const handleSyncAll = () => {
    setChannels((prev) => prev.map((c) => ({ ...c, lastSync: "Just now" })));
    addHostexLog(
      "All Channels",
      "Full 2-way inventory & rate parity sync via Hostex API"
    );
  };

  const handleToggleTwoWay = (channelId) => {
    setChannels((prev) =>
      prev.map((c) =>
        c.id === channelId ? { ...c, twoWaySync: !c.twoWaySync } : c
      )
    );
    toast.success("Channel 2-way sync preference updated.");
  };

  return (
    <div className="min-h-screen flex bg-valmont-cream">
      <AdminSidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Admin Top Header */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-valmont-sand px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden p-2 rounded-sm text-valmont-charcoal hover:bg-valmont-cream"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-valmont-burgundy">
                THE VALMONT PMS
              </p>
              <h1 className="font-serif text-xl sm:text-2xl font-semibold text-valmont-charcoal truncate">
                {TAB_TITLES[activeTab]}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab("hostex")}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium hover:bg-emerald-100 transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-600" />
              <span>Hostex Connected</span>
            </button>
            <button
              type="button"
              onClick={() =>
                toast("All systems operational • Last Hostex webhook 2m ago")
              }
              aria-label="Notifications"
              className="p-2 rounded-full border border-valmont-sand text-valmont-slate hover:text-valmont-burgundy hover:bg-valmont-cream transition-colors cursor-pointer"
            >
              <Bell className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Main Workspace Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {activeTab === "dashboard" && (
            <DashboardTab
              reservations={reservations}
              roomUnits={roomUnits}
              channels={channels}
              onNavigateTab={setActiveTab}
              onNewReservation={() => handleOpenNew()}
            />
          )}

          {activeTab === "calendar" && (
            <CalendarTab
              roomUnits={roomUnits}
              reservations={reservations}
              onEditReservation={handleOpenEdit}
              onCreateAtCell={(unitNum, dateIso) =>
                handleOpenNew(unitNum, dateIso)
              }
            />
          )}

          {activeTab === "reservations" && (
            <ReservationsTab
              reservations={reservations}
              onNewReservation={() => handleOpenNew()}
              onEditReservation={handleOpenEdit}
              onDeleteReservation={(item) => setDeletingTarget(item)}
            />
          )}

          {activeTab === "rooms" && (
            <RoomsInventoryTab
              roomUnits={roomUnits}
              onUpdateUnitStatus={handleUpdateUnitStatus}
            />
          )}

          {activeTab === "hostex" && (
            <HostexIntegrationTab
              channels={channels}
              logs={logs}
              onSyncChannel={handleSyncChannel}
              onSyncAll={handleSyncAll}
              onToggleTwoWay={handleToggleTwoWay}
            />
          )}
        </main>
      </div>

      <ReservationFormModal
        isOpen={formModalOpen}
        onClose={() => setFormModalOpen(false)}
        initialData={editingReservation}
        onSave={handleSaveReservation}
      />

      <ConfirmModal
        isOpen={Boolean(deletingTarget)}
        onClose={() => setDeletingTarget(null)}
        onConfirm={handleDeleteConfirm}
        title={`Delete Reservation ${deletingTarget?.id || ""}`}
        message={`Are you sure you want to delete the reservation for ${deletingTarget?.guestName}? The room will be released back to Hostex inventory.`}
      />
    </div>
  );
}
