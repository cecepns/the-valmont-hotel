"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowLeft,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { HOTEL_INFO } from "@/data/hotelData";
import { request } from "@/utils/request";
import { API_ENDPOINTS } from "@/utils/endpoints";
import Button from "@/components/ui/Button";

export default function AdminLoginClient() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("valmont_admin_token");
      if (token) {
        router.replace("/admin");
      }
    }
  }, [router]);

  const handleFillDemo = () => {
    setEmail("admin@thevalmonthotel.com");
    setPassword("ValmontAdmin2026!");
    toast("Demo admin credentials filled.");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error("Please enter your email and password.");
      return;
    }

    setLoading(true);
    try {
      const res = await request.post(API_ENDPOINTS.AUTH.LOGIN, {
        email: email.trim(),
        password,
      });

      if (res?.success && res?.data?.token) {
        localStorage.setItem("valmont_admin_token", res.data.token);
        localStorage.setItem(
          "valmont_admin_user",
          JSON.stringify(res.data.user)
        );
        toast.success(`Welcome back, ${res.data.user.name}!`);
        router.replace("/admin");
      }
    } catch (err) {
      // Graceful demo fallback if remote API hasn't deployed /auth/login yet
      const isDemoCreds =
        email.trim().toLowerCase() === "admin@thevalmonthotel.com" &&
        password === "ValmontAdmin2026!";

      if (isDemoCreds && err.message !== "Invalid email or password.") {
        localStorage.setItem("valmont_admin_token", "demo-valmont-session");
        localStorage.setItem(
          "valmont_admin_user",
          JSON.stringify({
            id: 1,
            name: "Valmont Administrator",
            email: "admin@thevalmonthotel.com",
            role: "Super Admin",
          })
        );
        toast.success("Signed in (Demo Mode)!");
        router.replace("/admin");
      } else {
        toast.error(err.message || "Invalid email or password.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-valmont-cream">
      {/* Left Visual Showcase */}
      <div className="hidden lg:flex lg:col-span-6 relative bg-valmont-charcoal text-white p-12 flex-col justify-between overflow-hidden">
        <Image
          src="/images/lobby/lobby-1.jpeg"
          alt="The Valmont Hotel Grand Lobby"
          fill
          sizes="50vw"
          className="object-cover opacity-55"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/70" />

        <div className="relative z-10 flex items-center justify-between">
          <Link href="/" className="relative block h-14 w-36">
            <Image
              src={HOTEL_INFO.logoLight}
              alt={HOTEL_INFO.name}
              fill
              sizes="144px"
              className="object-contain object-left"
            />
          </Link>
          <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-semibold uppercase tracking-[0.22em] text-valmont-gold-light">
            PMS & Hostex Portal
          </span>
        </div>

        <div className="relative z-10 max-w-lg space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-valmont-gold-light">
            HOTEL MANAGEMENT SYSTEM
          </p>
          <h1 className="font-serif text-4xl xl:text-5xl font-semibold leading-tight">
            Centralized Reservations, Housekeeping & Hostex OTA Sync
          </h1>
          <p className="text-sm text-white/80 leading-relaxed">
            Sign in to manage daily check-ins, room inventory, website rates,
            and real-time 2-way synchronization across Booking.com, Agoda,
            Airbnb, and Traveloka.
          </p>
        </div>

        <div className="relative z-10 text-xs text-white/60">
          © {new Date().getFullYear()} {HOTEL_INFO.name}. Authorized Staff Only.
        </div>
      </div>

      {/* Right Login Form */}
      <div className="lg:col-span-6 flex flex-col justify-center items-center p-6 sm:p-10">
        <div className="w-full max-w-md space-y-7">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-valmont-slate hover:text-valmont-burgundy transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Website
            </Link>
            <div className="lg:hidden relative h-10 w-24">
              <Image
                src={HOTEL_INFO.logo}
                alt={HOTEL_INFO.name}
                fill
                sizes="96px"
                className="object-contain object-right"
              />
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-valmont-burgundy">
              STAFF AUTHENTICATION
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-valmont-charcoal mt-1">
              Admin PMS Sign In
            </h2>
            <p className="text-sm text-valmont-slate mt-1.5">
              Enter your hotel administrator credentials to access the control
              panel.
            </p>
          </div>

          <form
            onSubmit={handleLogin}
            className="bg-white p-6 sm:p-7 rounded-sm border border-valmont-sand shadow-luxury space-y-5"
          >
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-valmont-slate/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@thevalmonthotel.com"
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-valmont-sand rounded-sm bg-valmont-cream/40 focus:outline-none focus:border-valmont-burgundy"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-valmont-slate mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-valmont-slate/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-10 py-2.5 text-sm border border-valmont-sand rounded-sm bg-valmont-cream/40 focus:outline-none focus:border-valmont-burgundy"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-valmont-slate hover:text-valmont-charcoal cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={loading}
            >
              <ShieldCheck className="w-4 h-4" />
              {loading ? "Signing In..." : "Sign In to Admin PMS"}
            </Button>
          </form>

          {/* Demo Credentials Helper Card */}
          <div className="p-4 rounded-sm bg-white/80 border border-dashed border-valmont-burgundy/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div>
              <p className="font-semibold text-valmont-burgundy flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Demo Admin Account
              </p>
              <p className="text-valmont-slate mt-0.5 font-mono">
                admin@thevalmonthotel.com / ValmontAdmin2026!
              </p>
            </div>
            <button
              type="button"
              onClick={handleFillDemo}
              className="px-3.5 py-2 bg-valmont-cream hover:bg-valmont-sand text-valmont-charcoal font-semibold uppercase tracking-wider rounded-sm border border-valmont-sand transition-colors shrink-0 cursor-pointer"
            >
              Auto-Fill
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
