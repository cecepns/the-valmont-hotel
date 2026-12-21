"use client";

import {
  Listbox,
  ListboxButton,
  ListboxOptions,
  ListboxOption,
} from "@headlessui/react";
import { ChevronDown, Check } from "lucide-react";

export default function LuxurySelect({
  value,
  onChange,
  options = [],
  placeholder = "Select an option",
  className = "",
}) {
  const selectedOption =
    options.find((opt) => opt.value === value) || options[0];

  return (
    <div className={`relative w-full ${className}`}>
      <Listbox value={value} onChange={onChange}>
        <ListboxButton className="relative w-full pl-3.5 pr-9 py-2.5 text-left text-sm border border-valmont-sand rounded-sm bg-valmont-cream/60 text-valmont-charcoal focus:outline-none focus:border-valmont-burgundy cursor-pointer transition-colors">
          <span className="block truncate">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <ChevronDown className="w-4 h-4 text-valmont-burgundy/80 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </ListboxButton>

        <ListboxOptions
          anchor="bottom start"
          transition
          className="z-[70] mt-1 w-[var(--button-width)] max-h-60 overflow-auto rounded-sm bg-white py-1 text-sm shadow-luxury-lg ring-1 ring-valmont-sand focus:outline-none transition duration-150 ease-out data-[closed]:opacity-0 data-[closed]:scale-95"
        >
          {options.map((opt) => (
            <ListboxOption
              key={opt.value}
              value={opt.value}
              className="group relative flex items-center justify-between gap-2 cursor-pointer select-none px-3.5 py-2.5 text-valmont-charcoal data-[focus]:bg-valmont-cream data-[selected]:bg-valmont-burgundy/10 data-[selected]:text-valmont-burgundy data-[selected]:font-medium transition-colors"
            >
              <span className="truncate">{opt.label}</span>
              <Check className="w-4 h-4 text-valmont-burgundy opacity-0 group-data-[selected]:opacity-100 shrink-0" />
            </ListboxOption>
          ))}
        </ListboxOptions>
      </Listbox>
    </div>
  );
}
