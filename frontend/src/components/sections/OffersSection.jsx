"use client";

import Image from "next/image";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { Tag, Copy, Star, Quote, ArrowRight } from "lucide-react";
import { TESTIMONIALS } from "@/data/hotelData";
import { useHotelContent } from "@/hooks/useHotelContent";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

export default function OffersSection({ onSelectOffer }) {
  const { offers } = useHotelContent();
  const handleCopyCode = (code) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code);
    }
    toast.success(`Promo code "${code}" copied! Apply it at checkout.`);
  };

  return (
    <section id="offers" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="EXCLUSIVE PACKAGES"
          title="Curated Stays & Seasonal Privileges"
          description="Elevate your highland getaway with direct-booking offers crafted for romantic retreats, families, and corporate travelers."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offers.map((offer, idx) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="bg-valmont-cream rounded-sm overflow-hidden border border-valmont-sand shadow-sm hover:shadow-luxury transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={offer.image}
                    alt={offer.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-valmont-gold text-valmont-charcoal text-[11px] font-bold uppercase tracking-widest rounded-sm shadow">
                    {offer.badge}
                  </span>
                </div>

                <div className="p-6">
                  <p className="text-xs font-medium text-valmont-burgundy uppercase tracking-widest">
                    {offer.validUntil}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-valmont-charcoal mt-1.5">
                    {offer.title}
                  </h3>
                  <p className="text-sm text-valmont-slate leading-relaxed mt-2.5">
                    {offer.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 space-y-3">
                <button
                  type="button"
                  onClick={() => handleCopyCode(offer.code)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 bg-white border border-dashed border-valmont-burgundy/40 rounded-sm text-xs hover:border-valmont-burgundy transition-colors"
                >
                  <span className="flex items-center gap-2 font-mono font-semibold text-valmont-burgundy">
                    <Tag className="w-3.5 h-3.5" />
                    {offer.code}
                  </span>
                  <span className="flex items-center gap-1 text-valmont-slate">
                    <Copy className="w-3.5 h-3.5" /> Copy
                  </span>
                </button>

                <Button
                  variant="primary"
                  className="w-full"
                  onClick={() =>
                    onSelectOffer(offer.recommendedRoom, offer.code)
                  }
                >
                  Claim Offer
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Guest Testimonials */}
        <div className="mt-24 pt-16 border-t border-valmont-sand">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-valmont-burgundy">
              GUEST IMPRESSIONS
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-valmont-charcoal mt-2">
              Cherished Moments Shared by Our Guests
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {TESTIMONIALS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="p-7 bg-valmont-cream rounded-sm border border-valmont-sand relative hover:shadow-luxury transition-shadow"
              >
                <Quote className="w-8 h-8 text-valmont-gold/30 absolute top-5 right-5" />
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-valmont-gold text-valmont-gold"
                    />
                  ))}
                </div>
                <p className="text-sm text-valmont-slate leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="mt-5 pt-4 border-t border-valmont-sand">
                  <p className="font-serif text-lg font-semibold text-valmont-charcoal">
                    {item.name}
                  </p>
                  <p className="text-xs text-valmont-slate">{item.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
