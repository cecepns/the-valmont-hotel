"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Maximize2, Users, BedDouble, Check, Eye } from "lucide-react";
import { formatIDR } from "@/utils/formatters";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";

export default function RoomDetailModal({ room, isOpen, onClose, onBookRoom }) {
  const [selectedImg, setSelectedImg] = useState(0);

  useEffect(() => {
    setSelectedImg(0);
  }, [room?.id]);

  if (!room) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={room.name}
      subtitle={`${room.category} • ${room.size}`}
      maxWidth="max-w-4xl"
    >
      <div className="space-y-6">
        {/* Photo Viewer */}
        <div className="space-y-2.5">
          <div className="relative aspect-[16/10] rounded-sm overflow-hidden bg-valmont-charcoal">
            <Image
              src={room.images[selectedImg]}
              alt={room.name}
              fill
              sizes="(max-width: 1024px) 100vw, 800px"
              className="object-cover"
            />
          </div>
          <div className="grid grid-cols-5 sm:grid-cols-6 gap-2">
            {room.images.map((img, idx) => (
              <button
                key={img}
                type="button"
                onClick={() => setSelectedImg(idx)}
                className={`relative aspect-[16/11] rounded-sm overflow-hidden border-2 transition-all ${
                  idx === selectedImg
                    ? "border-valmont-burgundy opacity-100"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={img}
                  alt={`${room.name} thumbnail ${idx + 1}`}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Key Specs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-valmont-cream rounded-sm border border-valmont-sand text-xs">
          <div className="flex items-center gap-2 text-valmont-charcoal">
            <Maximize2 className="w-4 h-4 text-valmont-burgundy shrink-0" />
            <span>{room.size}</span>
          </div>
          <div className="flex items-center gap-2 text-valmont-charcoal">
            <Users className="w-4 h-4 text-valmont-burgundy shrink-0" />
            <span>Max {room.maxGuests} Guests</span>
          </div>
          <div className="flex items-center gap-2 text-valmont-charcoal">
            <BedDouble className="w-4 h-4 text-valmont-burgundy shrink-0" />
            <span>{room.bedType}</span>
          </div>
          <div className="flex items-center gap-2 text-valmont-charcoal">
            <Eye className="w-4 h-4 text-valmont-burgundy shrink-0" />
            <span>{room.view}</span>
          </div>
        </div>

        <p className="text-sm sm:text-base text-valmont-slate leading-relaxed">
          {room.description}
        </p>

        {/* Amenities Grid */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-valmont-burgundy mb-3">
            In-Room Amenities & Privileges
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {room.amenities.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm text-valmont-charcoal"
              >
                <Check className="w-4 h-4 text-valmont-gold shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-5 border-t border-valmont-sand">
          <div>
            <p className="text-xs text-valmont-slate line-through">
              {formatIDR(room.originalPrice)}
            </p>
            <p className="font-serif text-3xl font-bold text-valmont-burgundy">
              {formatIDR(room.pricePerNight)}
              <span className="font-sans text-xs font-normal text-valmont-slate">
                {" "}
                / night (incl. breakfast)
              </span>
            </p>
          </div>
          <Button
            variant="primary"
            size="lg"
            className="w-full sm:w-auto"
            onClick={() => {
              onClose();
              onBookRoom(room.id);
            }}
          >
            Reserve This Room
          </Button>
        </div>
      </div>
    </Modal>
  );
}
