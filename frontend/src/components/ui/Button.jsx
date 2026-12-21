"use client";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  disabled = false,
  onClick,
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 font-medium tracking-wide transition-all duration-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-valmont-gold/60 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";

  const variants = {
    primary:
      "bg-valmont-burgundy text-white hover:bg-valmont-burgundy-dark shadow-md hover:shadow-lg",
    gold: "bg-valmont-gold text-valmont-charcoal hover:bg-valmont-gold-light shadow-md",
    outline:
      "border border-valmont-burgundy text-valmont-burgundy hover:bg-valmont-burgundy hover:text-white",
    "outline-light":
      "border border-white/80 text-white hover:bg-white hover:text-valmont-charcoal",
    ghost: "text-valmont-charcoal hover:bg-valmont-sand",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs uppercase tracking-widest",
    md: "px-6 py-3 text-xs sm:text-sm uppercase tracking-widest",
    lg: "px-8 py-4 text-sm uppercase tracking-widest",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
