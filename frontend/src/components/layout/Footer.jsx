"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Send,
} from "lucide-react";
import { HOTEL_INFO, NAV_LINKS } from "@/data/hotelData";
import { useHotelContent } from "@/hooks/useHotelContent";
import { request } from "@/utils/request";
import { API_ENDPOINTS } from "@/utils/endpoints";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  const { hotelInfo } = useHotelContent();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSubmitting(true);
    try {
      await request.post(API_ENDPOINTS.CONTACT.NEWSLETTER, { email });
      setEmail("");
      toast.success(
        "Thank you for joining The Valmont Circle! Exclusive offers are on their way."
      );
    } catch (err) {
      toast.error(err.message || "Subscription failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-valmont-charcoal text-white/85 pt-16 pb-28 lg:pb-8 border-t border-valmont-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="space-y-4">
            <Link href="/" className="relative block h-16 w-40">
              <Image
                src={HOTEL_INFO.logoLight}
                alt={HOTEL_INFO.name}
                fill
                sizes="160px"
                className="object-contain object-left"
              />
            </Link>
            <p className="text-sm text-white/65 leading-relaxed">
              {HOTEL_INFO.shortDescription}
            </p>
            <div className="flex items-center gap-3 pt-2">
              {hotelInfo.instagramUrl && (
                <a
                  href={hotelInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-valmont-gold hover:text-valmont-gold transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {hotelInfo.facebookUrl && (
                <a
                  href={hotelInfo.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-valmont-gold hover:text-valmont-gold transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold text-white mb-4">
              {t.footer.sitemap}
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/65 hover:text-valmont-gold-light transition-colors"
                  >
                    {t.nav[link.label] || link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold text-white mb-4">
              {t.footer.contactHours}
            </h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-valmont-gold shrink-0 mt-1" />
                <span>{hotelInfo.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-valmont-gold shrink-0" />
                <span>{hotelInfo.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-valmont-gold shrink-0" />
                <span>{hotelInfo.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-valmont-gold shrink-0 mt-1" />
                <span>
                  Check-in: {hotelInfo.checkInTime}
                  <br />
                  Check-out: {hotelInfo.checkOutTime}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold text-white mb-4">
              {t.footer.circleTitle}
            </h4>
            <p className="text-sm text-white/65 mb-4 leading-relaxed">
              {t.footer.circleDesc}
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.footer.emailPlaceholder}
                className="w-full px-4 py-2.5 text-sm bg-white/10 border border-white/20 rounded-sm text-white placeholder:text-white/45 focus:outline-none focus:border-valmont-gold"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-valmont-burgundy hover:bg-valmont-burgundy-light text-white text-xs font-semibold uppercase tracking-[0.2em] rounded-sm transition-colors disabled:opacity-60"
              >
                <Send className="w-3.5 h-3.5" />
                {submitting ? t.footer.subscribing : t.footer.subscribe}
              </button>
            </form>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>
            © {new Date().getFullYear()} {HOTEL_INFO.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-white transition-colors">
              FAQ & Policies
            </Link>
            <Link href="/offers" className="hover:text-white transition-colors">
              Best Rate Guarantee
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Concierge Desk
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
