"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import LuxurySelect from "@/components/ui/LuxurySelect";

const LIMIT_OPTIONS = [
  { value: 10, label: "10 / page" },
  { value: 25, label: "25 / page" },
  { value: 50, label: "50 / page" },
  { value: 100, label: "100 / page" },
];

export default function AdminPagination({
  page,
  limit,
  total,
  onPageChange,
  onLimitChange,
}) {
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const startItem = total === 0 ? 0 : (page - 1) * limit + 1;
  const endItem = Math.min(total, page * limit);

  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i += 1) {
    pageNumbers.push(i);
  }

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-valmont-sand">
      <div className="flex items-center gap-3 text-xs text-valmont-slate">
        <span>
          Showing <strong>{startItem}</strong>–<strong>{endItem}</strong> of{" "}
          <strong>{total}</strong> records
        </span>
        <div className="w-32">
          <LuxurySelect
            value={limit}
            options={LIMIT_OPTIONS}
            onChange={(val) => onLimitChange(Number(val))}
          />
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-valmont-sand rounded-sm bg-white text-valmont-charcoal hover:bg-valmont-cream disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          Previous
        </button>

        {pageNumbers.map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => onPageChange(num)}
            className={`w-8 h-8 text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
              num === page
                ? "bg-valmont-burgundy text-white shadow-sm"
                : "bg-white border border-valmont-sand text-valmont-charcoal hover:bg-valmont-cream"
            }`}
          >
            {num}
          </button>
        ))}

        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-valmont-sand rounded-sm bg-white text-valmont-charcoal hover:bg-valmont-cream disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          Next
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
