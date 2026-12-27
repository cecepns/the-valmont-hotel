"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Menu, Globe, Bell, RefreshCw } from "lucide-react";
import {
  ROOM_UNITS,
  INITIAL_RESERVATIONS,
  INITIAL_HOSTEX_CHANNELS,
  INITIAL_HOSTEX_LOGS,
} from "@/data/adminData";
import { getDefaultDates } from "@/utils/formatters";
import { request } from "@/utils/request";
import { API_ENDPOINTS } from "@/utils/endpoints";
import AdminSidebar from "@/components/admin/AdminSidebar";
import DashboardTab from "@/components/admin/DashboardTab";
import CalendarTab from "@/components/admin/CalendarTab";
import ReservationsTab from "@/components/admin/ReservationsTab";
import RoomsInventoryTab from "@/components/admin/RoomsInventoryTab";
import ContentManagementTab from "@/components/admin/ContentManagementTab";
import HostexIntegrationTab from "@/components/admin/HostexIntegrationTab";
import ReservationFormModal from "@/components/admin/ReservationFormModal";
import ConfirmModal from "@/components/admin/ConfirmModal";

const TAB_TITLES = {
  dashboard: "Hotel Operations Overview",
  calendar: "Reservation Calendar (Tape Chart)",
  reservations: "Reservations Management",
  rooms: "Rooms & Housekeeping",
  content: "Website Content & Rates",
  hostex: "Hostex Channel Manager",
};

export default function AdminDashboardClient() {
  const router = useRouter();
  const { checkIn, checkOut } = getDefaultDates();

  const [authChecked, setAuthChecked] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [reservations, setReservations] = useState(INITIAL_RESERVATIONS);
  const [roomUnits, setRoomUnits] = useState(ROOM_UNITS);
  const [channels, setChannels] = useState(INITIAL_HOSTEX_CHANNELS);
  const [logs, setLogs] = useState(INITIAL_HOSTEX_LOGS);
  const [hostexConnected, setHostexConnected] = useState(false);
  const [hostexPropertyId, setHostexPropertyId] = useState("");
  const [hostexApiToken, setHostexApiToken] = useState("");
  const [apiConnected, setApiConnected] = useState(false);
  const [loadingDashboard, setLoadingDashboard] = useState(true);

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingReservation, setEditingReservation] = useState(null);
  const [deletingTarget, setDeletingTarget] = useState(null);

  const fetchAllAdminData = useCallback(async () => {
    setLoadingDashboard(true);
    try {
      const [dashRes, hostexRes] = await Promise.all([
        request.get(API_ENDPOINTS.ADMIN.DASHBOARD),
        request.get(API_ENDPOINTS.HOSTEX.STATUS),
      ]);

      if (dashRes?.success && dashRes.data) {
        setReservations(dashRes.data.reservations);
        setRoomUnits(dashRes.data.roomUnits);
        setChannels(dashRes.data.channels);
        setApiConnected(true);
      }
      if (hostexRes?.success && hostexRes.data) {
        setLogs(hostexRes.data.logs);
        setHostexConnected(Boolean(hostexRes.data.isConnected));
        setHostexPropertyId(hostexRes.data.propertyId || "");
        setHostexApiToken(hostexRes.data.apiToken || "");
      }
    } catch {
      setApiConnected(false);
    } finally {
      setLoadingDashboard(false);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const token = localStorage.getItem("valmont_admin_token");
    if (!token) {
      router.replace("/admin/login");
      return;
    }
    try {
      const savedUser = localStorage.getItem("valmont_admin_user");
      if (savedUser) setAdminUser(JSON.parse(savedUser));
    } catch {
      // ignore parse error
    }
    setAuthChecked(true);
    fetchAllAdminData();
  }, [fetchAllAdminData, router]);

  const handleLogout = () => {
    localStorage.removeItem("valmont_admin_token");
    localStorage.removeItem("valmont_admin_user");
    toast.success("Signed out from Admin PMS.");
    router.replace("/admin/login");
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

  const handleSaveReservation = async (payload, isEdit) => {
    try {
      if (isEdit) {
        await request.put(
          API_ENDPOINTS.ADMIN.RESERVATION_DETAIL(payload.id),
          payload
        );
        toast.success(`Reservation ${payload.id} updated in MySQL & Hostex!`);
      } else {
        await request.post(API_ENDPOINTS.ADMIN.RESERVATIONS, payload);
        toast.success(`Reservation created in MySQL & pushed to Hostex!`);
      }
      await fetchAllAdminData();
    } catch (err) {
      toast.error(err.message || "Failed to save reservation.");
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingTarget) return;
    try {
      await request.remove(
        API_ENDPOINTS.ADMIN.RESERVATION_DETAIL(deletingTarget.id)
      );
      toast.success(`Reservation ${deletingTarget.id} deleted from MySQL.`);
      setDeletingTarget(null);
      await fetchAllAdminData();
    } catch (err) {
      toast.error(err.message || "Failed to delete reservation.");
    }
  };

  const handleUpdateUnitStatus = async (unitId, newStatus) => {
    try {
      await request.put(API_ENDPOINTS.ADMIN.ROOM_UNIT_DETAIL(unitId), {
        status: newStatus,
      });
      setRoomUnits((prev) =>
        prev.map((u) => (u.id === unitId ? { ...u, status: newStatus } : u))
      );
    } catch (err) {
      toast.error(err.message || "Failed to update room status.");
    }
  };

  const handleConnectHostex = async (propertyId, apiToken) => {
    try {
      await request.post(API_ENDPOINTS.HOSTEX.CONNECT, { propertyId, apiToken });
      setHostexConnected(true);
      setHostexPropertyId(propertyId);
      setHostexApiToken(apiToken);
      toast.success("Hostex Channel Manager connected!");
      await fetchAllAdminData();
    } catch {
      // Demo fallback if remote API hasn't updated yet
      setHostexConnected(true);
      setHostexPropertyId(propertyId);
      setHostexApiToken(apiToken);
      setChannels((prev) =>
        prev.map((c) => ({
          ...c,
          status: "Connected",
          twoWaySync: true,
          lastSync: "Just now",
        }))
      );
      toast.success("Hostex Channel Manager connected!");
    }
  };

  const handleDisconnectHostex = async () => {
    try {
      await request.post(API_ENDPOINTS.HOSTEX.DISCONNECT);
      await fetchAllAdminData();
    } catch {
      setChannels((prev) =>
        prev.map((c) =>
          c.id === "ch-direct"
            ? c
            : {
                ...c,
                status: "Disconnected",
                twoWaySync: false,
                lastSync: "Not synced",
              }
        )
      );
    }
    setHostexConnected(false);
    toast("Hostex Channel Manager disconnected.");
  };

  const handleSyncChannel = async (channelId) => {
    try {
      await request.post(API_ENDPOINTS.HOSTEX.SYNC_CHANNEL(channelId));
      await fetchAllAdminData();
    } catch (err) {
      toast.error(err.message || "Channel sync failed.");
    }
  };

  const handleSyncAll = async () => {
    try {
      await request.post(API_ENDPOINTS.HOSTEX.SYNC_ALL);
      await fetchAllAdminData();
    } catch (err) {
      toast.error(err.message || "Sync all failed.");
    }
  };

  const handleToggleTwoWay = async (channelId) => {
    const target = channels.find((c) => c.id === channelId);
    if (!target) return;
    try {
      await request.put(API_ENDPOINTS.HOSTEX.UPDATE_CHANNEL(channelId), {
        twoWaySync: !target.twoWaySync,
      });
      toast.success("Channel 2-way sync preference updated.");
      await fetchAllAdminData();
    } catch (err) {
      toast.error(err.message || "Failed to update channel.");
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-valmont-cream text-sm text-valmont-slate">
        Verifying Admin PMS session...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-valmont-cream">
      <AdminSidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onLogout={handleLogout}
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

          <div className="flex items-center gap-2.5 shrink-0">
            <span
              className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${
                apiConnected
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : "bg-amber-50 border-amber-200 text-amber-800"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  apiConnected ? "bg-emerald-500" : "bg-amber-500"
                }`}
              />
              {apiConnected ? "MySQL API Live" : "Offline Fallback"}
            </span>

            <button
              type="button"
              onClick={() => setActiveTab("hostex")}
              className={`hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium transition-colors cursor-pointer ${
                hostexConnected
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100"
                  : "bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100"
              }`}
            >
              <Globe
                className={`w-3.5 h-3.5 ${
                  hostexConnected ? "text-emerald-600" : "text-amber-600"
                }`}
              />
              <span>
                {hostexConnected ? "Hostex Connected" : "Hostex Not Connected"}
              </span>
            </button>

            <button
              type="button"
              onClick={fetchAllAdminData}
              aria-label="Refresh data"
              className="p-2 rounded-full border border-valmont-sand text-valmont-slate hover:text-valmont-burgundy hover:bg-valmont-cream transition-colors cursor-pointer"
            >
              <RefreshCw
                className={`w-4 h-4 ${loadingDashboard ? "animate-spin" : ""}`}
              />
            </button>

            <button
              type="button"
              onClick={() =>
                toast(
                  `Signed in as ${adminUser?.name || "Administrator"} (${
                    adminUser?.role || "Staff"
                  })`
                )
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

          {activeTab === "content" && <ContentManagementTab />}

          {activeTab === "hostex" && (
            <HostexIntegrationTab
              isConnected={hostexConnected}
              propertyId={hostexPropertyId}
              apiToken={hostexApiToken}
              channels={channels}
              logs={logs}
              onConnect={handleConnectHostex}
              onDisconnect={handleDisconnectHostex}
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
