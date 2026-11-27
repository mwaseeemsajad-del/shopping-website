import type { LucideIcon } from "lucide-react";
import { BadgePercent, Baby, Coins, CreditCard, Gift, Laptop, Percent, Sparkles, Store, Tag, Ticket, Truck, Zap } from "lucide-react";
import { CURRENCY } from "@/lib/format";

export const trendingKeywords = [
  "Baggy Pants For Women",
  "Plain Cotton T-Shirt",
  "Makeup Set",
  "Christmas Lights",
  "Sleepwear For Women",
  "Power Bank",
  "Wireless Earbuds",
];

export type Promo = {
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  /** CSS background (gradient) and text colour for the drawn banner. */
  background: string;
  color: string;
  /** Large decorative icon drawn on the right of the banner. */
  icon: LucideIcon;
};

export const heroSlides: Promo[] = [
  {
    title: "12.12 Year-End Sale",
    subtitle: "Up to 70% off on top brands. Ready. Set. Shop.",
    cta: "Shop the sale",
    href: "/search?keyword=sale",
    background: "linear-gradient(120deg, #ffe0e6 0%, #fff1d6 100%)",
    color: "#7a1a0a",
    icon: Percent,
  },
  {
    title: "Free Shipping Every Day",
    subtitle: `No minimum spend on thousands of items. Claim your ${CURRENCY}0 shipping vouchers.`,
    cta: "Claim vouchers",
    href: "/search?keyword=free+shipping",
    background: "linear-gradient(120deg, #d9f5ec 0%, #e6f0ff 100%)",
    color: "#0b4a3a",
    icon: Truck,
  },
  {
    title: "Gadget Week",
    subtitle: "0% installment for up to 12 months on phones and laptops.",
    cta: "Upgrade now",
    href: "/search?category=mobiles-gadgets",
    background: "linear-gradient(120deg, #1f2a44 0%, #3b2f63 100%)",
    color: "#ffffff",
    icon: Laptop,
  },
  {
    title: "Christmas Gift Shop",
    subtitle: `Thoughtful gifts for everyone under ${CURRENCY}499.`,
    cta: "Find a gift",
    href: "/search?keyword=gift",
    background: "linear-gradient(120deg, #b3121b 0%, #e0452b 100%)",
    color: "#ffffff",
    icon: Gift,
  },
];

export const sideBanners: Promo[] = [
  {
    title: `Extra ${CURRENCY}200 off`,
    subtitle: "Every Friday with partner bank cards",
    cta: "See banks",
    href: "#",
    background: "linear-gradient(120deg, #0b3d91 0%, #1f6fd1 100%)",
    color: "#ffffff",
    icon: CreditCard,
  },
  {
    title: `Free ${CURRENCY}300 voucher`,
    subtitle: "For new users on their first order",
    cta: "Sign up",
    href: "/signup",
    background: "linear-gradient(120deg, #b0127a 0%, #e83e8c 100%)",
    color: "#ffffff",
    icon: Ticket,
  },
];

export const quickLinks: { label: string; href: string; icon: LucideIcon; color: string }[] = [
  { label: "Lowest Price Guaranteed", href: "/search?keyword=deals", icon: Tag, color: "#d0011b" },
  { label: "Flash Deals", href: "#flash-deals", icon: Zap, color: "#ee4d2d" },
  { label: "Free Shipping & Vouchers", href: "/search?keyword=free+shipping", icon: Truck, color: "#00a77a" },
  { label: "Anais Beauty", href: "/search?category=makeup-fragrances", icon: Sparkles, color: "#e8327c" },
  { label: "Partner Promos", href: "#", icon: BadgePercent, color: "#0f9d58" },
  { label: "Coins Rewards", href: "#", icon: Coins, color: "#f4a100" },
  { label: "Anais Supermarket", href: "/search?category=groceries", icon: Store, color: "#2a6bd6" },
  { label: "Mom's Club", href: "/search?category=babies-kids", icon: Baby, color: "#ff7a45" },
];

/** Product ids shown in the Flash Deals rail, in order. */
export const flashDealIds = [
  "wireless-bluetooth-earbuds-with-charging-case",
  "20000mah-fast-charging-power-bank",
  "smart-watch-fitness-tracker-heart-rate-monitor",
  "automatic-folding-umbrella-uv-protection",
  "led-string-christmas-lights-10m-warm-white",
  "matte-lipstick-long-lasting",
  "polarized-sunglasses-cat-eye",
  "1080p-dash-cam-night-vision",
];

/** Fictional partner stores for the Anais Mall section. */
export const mallBrands: { name: string; color: string; category: string }[] = [
  { name: "Lumière", color: "#c2185b", category: "health-personal-care" },
  { name: "Kaya Home", color: "#00796b", category: "home-living" },
  { name: "Bayani Sports", color: "#1565c0", category: "sports-travel" },
  { name: "Mabuhay Foods", color: "#e65100", category: "groceries" },
  { name: "Pure Glow", color: "#6a1b9a", category: "makeup-fragrances" },
  { name: "Urban Thread", color: "#263238", category: "mens-apparel" },
  { name: "TechNest", color: "#283593", category: "laptops-computers" },
  { name: "Little Sprout", color: "#2e7d32", category: "babies-kids" },
];
