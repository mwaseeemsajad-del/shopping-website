import type { LucideIcon } from "lucide-react";
import {
  Baby,
  Bike,
  Camera,
  CookingPot,
  Dumbbell,
  Footprints,
  Gem,
  Headphones,
  HeartPulse,
  House,
  Laptop,
  Shirt,
  ShoppingBag,
  ShoppingBasket,
  Smartphone,
  Sparkles,
  ToyBrick,
  Tv,
  Watch,
} from "lucide-react";

export type Category = {
  slug: string;
  name: string;
  icon: LucideIcon;
  /** Icon colour; also tints the product placeholder image. */
  tone: string;
};

export const categories: Category[] = [
  { slug: "mens-apparel", name: "Men's Apparel", icon: Shirt, tone: "#1e4f91" },
  { slug: "mobiles-gadgets", name: "Mobiles & Gadgets", icon: Smartphone, tone: "#4b5563" },
  { slug: "mobile-accessories", name: "Mobile Accessories", icon: Headphones, tone: "#111827" },
  { slug: "home-entertainment", name: "Home Entertainment", icon: Tv, tone: "#0e7490" },
  { slug: "babies-kids", name: "Babies & Kids", icon: Baby, tone: "#2563eb" },
  { slug: "home-living", name: "Home & Living", icon: House, tone: "#b45309" },
  { slug: "groceries", name: "Groceries", icon: ShoppingBasket, tone: "#15803d" },
  { slug: "toys-games", name: "Toys, Games & Collectibles", icon: ToyBrick, tone: "#ea580c" },
  { slug: "womens-bags", name: "Women's Bags", icon: ShoppingBag, tone: "#166534" },
  { slug: "women-accessories", name: "Women Accessories", icon: Gem, tone: "#be123c" },
  { slug: "womens-apparel", name: "Women's Apparel", icon: Shirt, tone: "#db2777" },
  { slug: "health-personal-care", name: "Health & Personal Care", icon: HeartPulse, tone: "#059669" },
  { slug: "makeup-fragrances", name: "Makeup & Fragrances", icon: Sparkles, tone: "#9f1239" },
  { slug: "home-appliances", name: "Home Appliances", icon: CookingPot, tone: "#16a34a" },
  { slug: "laptops-computers", name: "Laptops & Computers", icon: Laptop, tone: "#374151" },
  { slug: "cameras", name: "Cameras", icon: Camera, tone: "#dc2626" },
  { slug: "sports-travel", name: "Sports & Travel", icon: Dumbbell, tone: "#c2410c" },
  { slug: "mens-bags-accessories", name: "Men's Bags & Accessories", icon: Watch, tone: "#475569" },
  { slug: "mens-shoes", name: "Men's Shoes", icon: Footprints, tone: "#1d4ed8" },
  { slug: "motors", name: "Motors", icon: Bike, tone: "#1f2937" },
];

export const categoryBySlug = (slug: string) =>
  categories.find((c) => c.slug === slug);

/** Sub-category links shown in the footer directory. */
export const categoryDirectory: { slug: string; links: string[] }[] = [
  { slug: "mens-apparel", links: ["Tops", "Shorts", "Pants", "Jeans", "Hoodies & Sweatshirts", "Jackets", "Sleepwear"] },
  { slug: "womens-apparel", links: ["Dresses", "Tops", "Tees", "Skirts", "Jumpsuits", "Lingerie", "Plus Size"] },
  { slug: "mobiles-gadgets", links: ["Portable Audio", "Wearables", "Tablets", "Mobiles"] },
  { slug: "health-personal-care", links: ["Bath & Body", "Hair Care", "Skin Care", "Men's Grooming", "Supplements"] },
  { slug: "mobile-accessories", links: ["Cases & Covers", "Powerbanks & Chargers", "Cables", "Attachments"] },
  { slug: "makeup-fragrances", links: ["Palettes & Makeup Sets", "Nails", "Fragrances", "Face Makeup", "Lip Makeup"] },
  { slug: "home-appliances", links: ["Small Household Appliances", "Large Appliances", "Vacuum Cleaners", "Cooling & Heating"] },
  { slug: "babies-kids", links: ["Baby Detergent", "Baby Gear", "Nursery", "Feeding & Nursing", "Diapers & Wipes"] },
  { slug: "laptops-computers", links: ["USB Gadgets", "Computer Hardware", "Storage", "Network Components", "Laptops & Desktops"] },
  { slug: "home-living", links: ["Furniture", "Lighting", "Bedding", "Bath", "Kitchenware", "Storage & Organization"] },
  { slug: "groceries", links: ["Seasoning & Staples", "Gift Set & Hampers", "Dairy & Eggs", "Snacks & Sweets", "Beverages"] },
  { slug: "toys-games", links: ["Dress Up & Pretend", "Sports & Outdoor Toys", "Dolls", "Educational Toys", "Board Games"] },
  { slug: "home-entertainment", links: ["Projectors", "TV Accessories", "Television"] },
  { slug: "cameras", links: ["Car / Dash Camera", "Drones", "CCTV / IP Camera", "Action Camera", "Digital Camera"] },
  { slug: "sports-travel", links: ["Travel Bags", "Camping & Hiking", "Racket Sports", "Activewear", "Fitness Accessory"] },
  { slug: "motors", links: ["Car Care & Detailing", "Automotive Parts", "Car Electronics", "Motorcycle Accessories"] },
  { slug: "womens-bags", links: ["Shoulder Bags", "Tote Bags", "Handbags", "Clutches", "Backpacks"] },
  { slug: "women-accessories", links: ["Jewelry", "Watches", "Hair Accessories", "Eyewear", "Wallets & Pouches"] },
  { slug: "mens-shoes", links: ["Loafer & Boat Shoes", "Sneakers", "Sandals & Flip Flops", "Boots", "Formal"] },
  { slug: "mens-bags-accessories", links: ["Hats & Caps", "Wallets", "Eyewear", "Watches", "Men's Bags"] },
];
