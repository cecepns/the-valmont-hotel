"use client";

import Image from "next/image";
import Link from "next/link";
import {
  LayoutDashboard,
  CalendarDays,
  ClipboardList,
  BedDouble,
  Globe,
  FileEdit,
  ExternalLink,
  PanelLeftClose,
  PanelLeftOpen,
  LogOut,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { HOTEL_INFO } from "@/data/hotelData";

const MENU_ITEMS = [
  { id: "dashboard", label: "Overview", icon: LayoutDashboard },
  { id: "calendar", label: "Reservation Calendar", icon: CalendarDays },
  { id: "reservations", label: "Reservations", icon: ClipboardList },
  { id: "rooms", label: "Rooms & Inventory", icon: BedDouble },
  { id: "content", label: "Website Content", icon: FileEdit },
  { id: "hostex", label: "Hostex Channel Manager", icon: Globe },
];

export default function AdminSidebar({
  activeTab,
  onSelectTab,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onLogout,
}) {
  const renderNav = (isMobile = false) => (
    <div className="flex flex-col h-full justify-between">
      <div>
        {/* Brand Header */}
        <div className="flex items-center justify-between px-4 py-5 border-b border-white/10">
          {(!collapsed || isMobile) && (
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative h-9 w-24 shrink-0">
                <Image
                  src={HOTEL_INFO.logoLight}
                  alt={HOTEL_INFO.name}
                  fill
                  sizes="96px"
                  className="object-contain object-left"
                />
              </div>
              <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest bg-valmont-gold text-valmont-charcoal rounded-sm">
                PMS
              </span>
            </div>
          )}

          {isMobile ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close sidebar"
              className="p-2 rounded-sm text-white/75 hover:bg-white/10 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="p-2 rounded-sm text-white/70 hover:bg-white/10 hover:text-white mx-auto"
            >
              {collapsed ? (
                <PanelLeftOpen className="w-5 h-5" />
              ) : (
                <PanelLeftClose className="w-5 h-5" />
              )}
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="p-3 space-y-1.5 mt-2">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectTab(item.id);
                  if (isMobile) onCloseMobile();
                }}
                title={collapsed && !isMobile ? item.label : undefined}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-sm text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-valmont-burgundy text-white shadow-sm"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                } ${collapsed && !isMobile ? "justify-center px-2" : ""}`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0 text-valmont-gold-light" />
                {(!collapsed || isMobile) && (
                  <span className="truncate">{item.label}</span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Live Site & Sign Out */}
      <div className="p-3 border-t border-white/10 space-y-1">
        <Link
          href="/"
          className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-sm text-xs font-medium text-white/75 hover:bg-white/10 hover:text-white transition-colors ${
            collapsed && !isMobile ? "justify-center px-2" : ""
          }`}
        >
          <ExternalLink className="w-4 h-4 shrink-0 text-valmont-gold-light" />
          {(!collapsed || isMobile) && <span>View Public Website</span>}
        </Link>

        {onLogout && (
          <button
            type="button"
            onClick={onLogout}
            title={collapsed && !isMobile ? "Sign Out" : undefined}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-sm text-xs font-medium text-rose-300 hover:bg-rose-500/20 hover:text-rose-200 transition-colors cursor-pointer ${
              collapsed && !isMobile ? "justify-center px-2" : ""
            }`}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {(!collapsed || isMobile) && <span>Sign Out</span>}
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 bg-valmont-charcoal text-white border-r border-white/10 transition-all duration-300 ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        {renderNav(false)}
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="fixed top-0 left-0 bottom-0 w-72 bg-valmont-charcoal text-white shadow-2xl z-10"
            >
              {renderNav(true)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
