"use client";

import toast from "react-hot-toast";
import { BedDouble } from "lucide-react";
import { formatIDR } from "@/utils/formatters";
import LuxurySelect from "@/components/ui/LuxurySelect";

const HOUSEKEEPING_OPTIONS = [
  { value: "Clean", label: "Clean (Ready)" },
  { value: "Occupied", label: "Occupied" },
  { value: "Dirty", label: "Dirty (Needs Cleaning)" },
  { value: "Maintenance", label: "Maintenance" },
];

export default function RoomsInventoryTab({ roomUnits, onUpdateUnitStatus }) {
  const handleStatusChange = (unit, newStatus) => {
    onUpdateUnitStatus(unit.id, newStatus);
    toast.success(`Room ${unit.number} updated to "${newStatus}"`);
  };

  return (
    <div className="bg-white rounded-sm border border-valmont-sand shadow-sm p-5 space-y-5">
      <div>
        <h2 className="font-serif text-2xl font-semibold text-valmont-charcoal">
          Rooms & Housekeeping Inventory
        </h2>
        <p className="text-xs text-valmont-slate mt-0.5">
          Manage real-time room status and nightly base rates pushed to Hostex.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {roomUnits.map((unit) => (
          <div
            key={unit.id}
            className="p-4 rounded-sm border border-valmont-sand bg-valmont-cream/40 space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-sm bg-valmont-burgundy/10 text-valmont-burgundy">
                  <BedDouble className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-valmont-charcoal">
                    Room {unit.number}
                  </h3>
                  <p className="text-xs text-valmont-slate">
                    {unit.typeName} • Floor {unit.floor}
                  </p>
                </div>
              </div>
              <span
                className={`px-2 py-0.5 rounded-sm text-[10px] font-semibold ${
                  unit.status === "Clean"
                    ? "bg-emerald-100 text-emerald-800"
                    : unit.status === "Occupied"
                    ? "bg-blue-100 text-blue-800"
                    : unit.status === "Dirty"
                    ? "bg-amber-100 text-amber-800"
                    : "bg-rose-100 text-rose-800"
                }`}
              >
                {unit.status}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs pt-2 border-t border-valmont-sand">
              <span className="text-valmont-slate">Base Rate / Night</span>
              <span className="font-semibold text-valmont-burgundy">
                {formatIDR(unit.rate)}
              </span>
            </div>

            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-wider text-valmont-slate mb-1">
                Update Status
              </label>
              <LuxurySelect
                value={unit.status}
                options={HOUSEKEEPING_OPTIONS}
                onChange={(val) => handleStatusChange(unit, val)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
