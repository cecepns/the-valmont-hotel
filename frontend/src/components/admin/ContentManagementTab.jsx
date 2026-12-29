"use client";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { Pencil, Save, X, FileEdit, Tag, MapPin } from "lucide-react";
import { request } from "@/utils/request";
import { API_ENDPOINTS } from "@/utils/endpoints";
import { HOTEL_INFO } from "@/data/hotelData";
import { formatIDR } from "@/utils/formatters";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";

export default function ContentManagementTab() {
  const [rooms, setRooms] = useState([]);
  const [offers, setOffers] = useState([]);
  const [settings, setSettings] = useState({
    address: HOTEL_INFO.address,
    phone: HOTEL_INFO.phone,
    whatsapp: HOTEL_INFO.whatsapp,
    email: HOTEL_INFO.email,
    eventsEmail: HOTEL_INFO.eventsEmail,
    checkInTime: HOTEL_INFO.checkInTime,
    checkOutTime: HOTEL_INFO.checkOutTime,
    instagramUrl: HOTEL_INFO.instagramUrl,
    facebookUrl: HOTEL_INFO.facebookUrl,
    tiktokUrl: HOTEL_INFO.tiktokUrl,
  });
  const [loading, setLoading] = useState(true);
  const [editingRoom, setEditingRoom] = useState(null);
  const [saving, setSaving] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const [roomsRes, offersRes, settingsRes] = await Promise.all([
        request.get(API_ENDPOINTS.ROOMS.LIST, { limit: 20 }),
        request.get(API_ENDPOINTS.OFFERS.LIST, { limit: 20 }),
        request.get(API_ENDPOINTS.SETTINGS.GET),
      ]);
      if (roomsRes?.success) setRooms(roomsRes.data);
      if (offersRes?.success) setOffers(offersRes.data);
      if (settingsRes?.success && settingsRes.data) {
        setSettings((prev) => ({ ...prev, ...settingsRes.data }));
      }
    } catch (err) {
      toast.error(err.message || "Failed to load website content.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    if (!settings.address.trim() || !settings.email.trim() || !settings.phone.trim()) {
      toast.error("Address, email, and phone are required.");
      return;
    }
    setSavingSettings(true);
    try {
      await request.put(API_ENDPOINTS.ADMIN.SETTINGS_UPDATE, settings);
      toast.success("Hotel address, email & social media links updated!");
    } catch (err) {
      toast.error(err.message || "Failed to update hotel settings.");
    } finally {
      setSavingSettings(false);
    }
  };

  const handleSaveRoom = async (e) => {
    e.preventDefault();
    if (!editingRoom) return;
    setSaving(true);
    try {
      await request.put(
        API_ENDPOINTS.ADMIN.ROOM_TYPE_UPDATE(editingRoom.id),
        {
          name: editingRoom.name,
          badge: editingRoom.badge,
          pricePerNight: Number(editingRoom.pricePerNight),
          originalPrice: Number(editingRoom.originalPrice),
          shortDescription: editingRoom.shortDescription,
        }
      );
      toast.success(
        `${editingRoom.name} updated in MySQL & pushed to website + Hostex!`
      );
      setEditingRoom(null);
      loadData();
    } catch (err) {
      toast.error(err.message || "Failed to update room content.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Hotel Address, Email & Social Media Manager */}
      <form
        onSubmit={handleSaveSettings}
        className="bg-white rounded-sm border border-valmont-sand shadow-sm p-5 space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-valmont-sand">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-valmont-charcoal flex items-center gap-2">
              <MapPin className="w-5 h-5 text-valmont-burgundy" />
              Hotel Address, Contact & Social Media
            </h2>
            <p className="text-xs text-valmont-slate mt-0.5">
              Changes saved here automatically update the Footer and Contact
              page across the public website.
            </p>
          </div>
          <Button type="submit" variant="primary" disabled={savingSettings}>
            <Save className="w-4 h-4" />
            {savingSettings ? "Saving..." : "Save Contact & Links"}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
              Hotel Full Address *
            </label>
            <textarea
              rows={2}
              value={settings.address}
              onChange={(e) =>
                setSettings({ ...settings, address: e.target.value })
              }
              className="w-full px-3.5 py-2 text-sm border border-valmont-sand rounded-sm bg-valmont-cream/40 focus:outline-none focus:border-valmont-burgundy"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
              Reservations Email *
            </label>
            <input
              type="email"
              value={settings.email}
              onChange={(e) =>
                setSettings({ ...settings, email: e.target.value })
              }
              className="w-full px-3.5 py-2 text-sm border border-valmont-sand rounded-sm bg-valmont-cream/40 focus:outline-none focus:border-valmont-burgundy"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
              Events & Ballroom Email
            </label>
            <input
              type="email"
              value={settings.eventsEmail}
              onChange={(e) =>
                setSettings({ ...settings, eventsEmail: e.target.value })
              }
              className="w-full px-3.5 py-2 text-sm border border-valmont-sand rounded-sm bg-valmont-cream/40 focus:outline-none focus:border-valmont-burgundy"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
              Phone Number *
            </label>
            <input
              type="text"
              value={settings.phone}
              onChange={(e) =>
                setSettings({ ...settings, phone: e.target.value })
              }
              className="w-full px-3.5 py-2 text-sm border border-valmont-sand rounded-sm bg-valmont-cream/40 focus:outline-none focus:border-valmont-burgundy"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
              WhatsApp Number
            </label>
            <input
              type="text"
              value={settings.whatsapp}
              onChange={(e) =>
                setSettings({ ...settings, whatsapp: e.target.value })
              }
              className="w-full px-3.5 py-2 text-sm border border-valmont-sand rounded-sm bg-valmont-cream/40 focus:outline-none focus:border-valmont-burgundy"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
              Instagram URL
            </label>
            <input
              type="url"
              value={settings.instagramUrl}
              onChange={(e) =>
                setSettings({ ...settings, instagramUrl: e.target.value })
              }
              placeholder="https://instagram.com/..."
              className="w-full px-3.5 py-2 text-sm border border-valmont-sand rounded-sm bg-valmont-cream/40 focus:outline-none focus:border-valmont-burgundy"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
              Facebook URL
            </label>
            <input
              type="url"
              value={settings.facebookUrl}
              onChange={(e) =>
                setSettings({ ...settings, facebookUrl: e.target.value })
              }
              placeholder="https://facebook.com/..."
              className="w-full px-3.5 py-2 text-sm border border-valmont-sand rounded-sm bg-valmont-cream/40 focus:outline-none focus:border-valmont-burgundy"
            />
          </div>
        </div>
      </form>

      {/* Room Types & Public Website Rates */}
      <div className="bg-white rounded-sm border border-valmont-sand shadow-sm p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-valmont-charcoal flex items-center gap-2">
              <FileEdit className="w-5 h-5 text-valmont-burgundy" />
              Website Room Content & Rates
            </h2>
            <p className="text-xs text-valmont-slate mt-0.5">
              Changes saved here update the public website (`/`, `/rooms`,
              `/booking`) and push rate parity to Hostex.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="py-10 text-center text-xs text-valmont-slate">
            Loading room content from MySQL...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {rooms.map((room) => (
              <div
                key={room.id}
                className="p-4 rounded-sm border border-valmont-sand bg-valmont-cream/40 flex flex-col justify-between space-y-3"
              >
                <div>
                  <span className="px-2 py-0.5 bg-valmont-burgundy text-white text-[10px] font-semibold uppercase tracking-widest rounded-sm">
                    {room.badge}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-valmont-charcoal mt-2">
                    {room.name}
                  </h3>
                  <p className="text-xs text-valmont-slate mt-1 line-clamp-2">
                    {room.shortDescription}
                  </p>
                </div>

                <div className="pt-3 border-t border-valmont-sand flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-valmont-slate line-through">
                      {formatIDR(room.originalPrice)}
                    </p>
                    <p className="font-serif text-lg font-bold text-valmont-burgundy">
                      {formatIDR(room.pricePerNight)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingRoom({ ...room })}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-valmont-burgundy text-valmont-burgundy hover:bg-valmont-burgundy hover:text-white rounded-sm text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Active Offers */}
      <div className="bg-white rounded-sm border border-valmont-sand shadow-sm p-5 space-y-4">
        <h3 className="font-serif text-xl font-semibold text-valmont-charcoal flex items-center gap-2">
          <Tag className="w-4 h-4 text-valmont-burgundy" />
          Active Website Promo Offers
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="p-4 rounded-sm border border-valmont-sand bg-valmont-cream/40 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-valmont-burgundy">
                  {offer.code}
                </span>
                <span className="px-2 py-0.5 bg-valmont-gold/25 text-valmont-charcoal text-[10px] font-semibold rounded-sm">
                  {offer.discountPercent}% OFF
                </span>
              </div>
              <p className="font-serif text-lg font-semibold text-valmont-charcoal">
                {offer.title}
              </p>
              <p className="text-xs text-valmont-slate">{offer.validUntil}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Room Content Modal */}
      <Modal
        isOpen={Boolean(editingRoom)}
        onClose={() => setEditingRoom(null)}
        title={`Edit ${editingRoom?.name || "Room"}`}
        subtitle="WEBSITE CONTENT & RATE PARITY"
        maxWidth="max-w-lg"
      >
        {editingRoom && (
          <form onSubmit={handleSaveRoom} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
                Room Name
              </label>
              <input
                type="text"
                value={editingRoom.name}
                onChange={(e) =>
                  setEditingRoom({ ...editingRoom, name: e.target.value })
                }
                className="w-full px-3.5 py-2 text-sm border border-valmont-sand rounded-sm focus:outline-none focus:border-valmont-burgundy"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
                  Price / Night (IDR)
                </label>
                <input
                  type="number"
                  value={editingRoom.pricePerNight}
                  onChange={(e) =>
                    setEditingRoom({
                      ...editingRoom,
                      pricePerNight: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2 text-sm border border-valmont-sand rounded-sm focus:outline-none focus:border-valmont-burgundy"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
                  Badge Label
                </label>
                <input
                  type="text"
                  value={editingRoom.badge}
                  onChange={(e) =>
                    setEditingRoom({ ...editingRoom, badge: e.target.value })
                  }
                  className="w-full px-3.5 py-2 text-sm border border-valmont-sand rounded-sm focus:outline-none focus:border-valmont-burgundy"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1">
                Short Description
              </label>
              <textarea
                rows={3}
                value={editingRoom.shortDescription}
                onChange={(e) =>
                  setEditingRoom({
                    ...editingRoom,
                    shortDescription: e.target.value,
                  })
                }
                className="w-full px-3.5 py-2 text-sm border border-valmont-sand rounded-sm focus:outline-none focus:border-valmont-burgundy"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="ghost" onClick={() => setEditingRoom(null)}>
                <X className="w-4 h-4" /> Cancel
              </Button>
              <Button type="submit" variant="primary" disabled={saving}>
                <Save className="w-4 h-4" />
                {saving ? "Saving..." : "Save & Publish"}
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
