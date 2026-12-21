"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import {
  Globe,
  RefreshCw,
  CheckCircle2,
  Copy,
  KeyRound,
  Activity,
  Link2,
} from "lucide-react";
import { API_ENDPOINTS } from "@/utils/endpoints";

export default function HostexIntegrationTab({
  channels,
  logs,
  onSyncChannel,
  onSyncAll,
  onToggleTwoWay,
}) {
  const [syncingId, setSyncingId] = useState(null);
  const [syncingAll, setSyncingAll] = useState(false);
  const [workspaceId, setWorkspaceId] = useState("HX-VALMONT-8810");
  const [apiKey, setApiKey] = useState("hx_live_98a7c4e2f109b881d77201");

  const webhookUrl = `https://api.thevalmonthotel.com${API_ENDPOINTS.HOSTEX.WEBHOOK}`;

  const handleCopyWebhook = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(webhookUrl);
    }
    toast.success("Hostex Webhook URL copied!");
  };

  const handleSyncSingle = (channel) => {
    setSyncingId(channel.id);
    setTimeout(() => {
      setSyncingId(null);
      onSyncChannel(channel.id);
      toast.success(`${channel.name} synchronized via Hostex!`);
    }, 700);
  };

  const handleSyncAllClick = () => {
    setSyncingAll(true);
    setTimeout(() => {
      setSyncingAll(false);
      onSyncAll();
      toast.success("All OTA channels synchronized with Hostex!");
    }, 900);
  };

  return (
    <div className="space-y-6">
      {/* Hostex Connection Header Card */}
      <div className="bg-white rounded-sm border border-valmont-sand shadow-sm p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-valmont-sand">
          <div className="flex items-start gap-3.5">
            <div className="p-3 rounded-sm bg-valmont-burgundy text-white shrink-0">
              <Globe className="w-6 h-6 text-valmont-gold-light" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="font-serif text-2xl font-semibold text-valmont-charcoal">
                  Hostex Channel Manager Integration
                </h2>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Connected
                </span>
              </div>
              <p className="text-xs text-valmont-slate mt-1">
                2-way real-time inventory, rate parity, and reservation webhook
                synchronization powered by Hostex API.
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={syncingAll}
            onClick={handleSyncAllClick}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-valmont-burgundy hover:bg-valmont-burgundy-dark text-white text-xs font-semibold uppercase tracking-widest rounded-sm transition-colors disabled:opacity-60 cursor-pointer shrink-0"
          >
            <RefreshCw
              className={`w-4 h-4 ${syncingAll ? "animate-spin" : ""}`}
            />
            {syncingAll ? "Syncing All..." : "Sync All Channels"}
          </button>
        </div>

        {/* API Credentials & Webhook Configuration */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-5">
          <div>
            <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-valmont-slate mb-1.5">
              <Link2 className="w-3.5 h-3.5 text-valmont-burgundy" />
              Hostex Property ID
            </label>
            <input
              type="text"
              value={workspaceId}
              onChange={(e) => setWorkspaceId(e.target.value)}
              className="w-full px-3.5 py-2 text-xs font-mono border border-valmont-sand rounded-sm bg-valmont-cream/40 focus:outline-none focus:border-valmont-burgundy"
            />
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-valmont-slate mb-1.5">
              <KeyRound className="w-3.5 h-3.5 text-valmont-burgundy" />
              Hostex API Token
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full px-3.5 py-2 text-xs font-mono border border-valmont-sand rounded-sm bg-valmont-cream/40 focus:outline-none focus:border-valmont-burgundy"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-valmont-slate mb-1.5">
              Webhook Callback URL
            </label>
            <div className="flex gap-1.5">
              <input
                type="text"
                readOnly
                value={webhookUrl}
                className="flex-1 px-3 py-2 text-xs font-mono border border-valmont-sand rounded-sm bg-valmont-cream/60 text-valmont-slate truncate"
              />
              <button
                type="button"
                onClick={handleCopyWebhook}
                className="px-3 py-2 border border-valmont-sand rounded-sm hover:bg-valmont-cream text-valmont-charcoal cursor-pointer"
                aria-label="Copy webhook URL"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Connected OTA Channels Table + Live Activity Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white rounded-sm border border-valmont-sand shadow-sm p-5">
          <h3 className="font-serif text-xl font-semibold text-valmont-charcoal mb-4">
            Connected OTA Channels
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-valmont-sand text-valmont-slate uppercase tracking-wider bg-valmont-cream/60">
                  <th className="py-3 px-3">Channel</th>
                  <th className="py-3 px-3">Hostex Listing</th>
                  <th className="py-3 px-3">Mapped</th>
                  <th className="py-3 px-3">2-Way Sync</th>
                  <th className="py-3 px-3">Last Sync</th>
                  <th className="py-3 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-valmont-sand/70">
                {channels.map((ch) => (
                  <tr key={ch.id} className="hover:bg-valmont-cream/40">
                    <td className="py-3.5 px-3 font-semibold text-valmont-charcoal">
                      {ch.name}
                      <span className="block text-[11px] font-normal text-valmont-slate">
                        {ch.bookingsThisMonth} bookings this month
                      </span>
                    </td>
                    <td className="py-3.5 px-3 font-mono text-valmont-slate">
                      {ch.hostexListingId}
                    </td>
                    <td className="py-3.5 px-3 text-valmont-charcoal">
                      {ch.mappedRooms} units
                    </td>
                    <td className="py-3.5 px-3">
                      <button
                        type="button"
                        onClick={() => onToggleTwoWay(ch.id)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-semibold cursor-pointer transition-colors ${
                          ch.twoWaySync
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {ch.twoWaySync ? "Active" : "Paused"}
                      </button>
                    </td>
                    <td className="py-3.5 px-3 text-valmont-slate whitespace-nowrap">
                      {ch.lastSync}
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <button
                        type="button"
                        disabled={syncingId === ch.id}
                        onClick={() => handleSyncSingle(ch)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-valmont-burgundy text-valmont-burgundy hover:bg-valmont-burgundy hover:text-white rounded-sm text-[11px] font-semibold uppercase tracking-wider transition-colors disabled:opacity-50 cursor-pointer"
                      >
                        <RefreshCw
                          className={`w-3 h-3 ${
                            syncingId === ch.id ? "animate-spin" : ""
                          }`}
                        />
                        Sync
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Sync Activity Feed */}
        <div className="lg:col-span-4 bg-white rounded-sm border border-valmont-sand shadow-sm p-5">
          <h3 className="font-serif text-xl font-semibold text-valmont-charcoal flex items-center gap-2 mb-4">
            <Activity className="w-4 h-4 text-valmont-burgundy" />
            Hostex Sync Logs
          </h3>
          <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
            {logs.map((log) => (
              <div
                key={log.id}
                className="p-3 rounded-sm bg-valmont-cream/60 border border-valmont-sand text-xs space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-valmont-burgundy">
                    {log.channel}
                  </span>
                  <span className="font-mono text-[10px] text-valmont-slate">
                    {log.time}
                  </span>
                </div>
                <p className="text-valmont-charcoal leading-relaxed">
                  {log.event}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
