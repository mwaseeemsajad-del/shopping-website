/**
 * Sample catalogue. Frontend-only stand-in for a database.
 * Add a real photo by setting `image` (local `/products/x.jpg` or a full URL
 * whose host is allowed in next.config.ts); otherwise a placeholder is drawn.
 */
export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  sold: number;
  rating: number;
  location: string;
  image?: string;
  mall: boolean;
  freeShipping: boolean;
};

type Row = [name: string, category: string, price: number, original: number, sold: number, rating: number, location: string];

const rows: Row[] = [
  ["Cotton Crew Neck T-Shirt for Men, Plain Basic Tee", "mens-apparel", 149, 299, 12400, 4.8, "Metro Manila"],
  ["Slim Fit Stretch Denim Jeans", "mens-apparel", 459, 899, 5300, 4.7, "Bulacan"],
  ["Oversized Hoodie Jacket Unisex", "mens-apparel", 389, 650, 8800, 4.8, "Cavite"],
  ["Wireless Bluetooth Earbuds with Charging Case", "mobile-accessories", 299, 999, 45200, 4.7, "Metro Manila"],
  ["20000mAh Fast Charging Power Bank", "mobile-accessories", 549, 1299, 30100, 4.9, "Laguna"],
  ["6.7 inch Android Smartphone 8GB + 256GB", "mobiles-gadgets", 8999, 12999, 2100, 4.8, "Metro Manila"],
  ["Smart Watch Fitness Tracker, Heart Rate Monitor", "mobiles-gadgets", 699, 1599, 15600, 4.6, "Overseas"],
  ["43 inch Full HD Smart TV", "home-entertainment", 11990, 15990, 860, 4.8, "Metro Manila"],
  ["Mini Portable Projector 1080p", "home-entertainment", 2199, 3999, 1900, 4.5, "Overseas"],
  ["Baby Diaper Pants Large, 40 pcs", "babies-kids", 399, 520, 308000, 4.9, "Metro Manila"],
  ["Kids Rain Boots, Non-slip", "babies-kids", 259, 450, 3200, 4.7, "Pampanga"],
  ["Automatic Folding Umbrella, UV Protection", "home-living", 199, 399, 273000, 4.8, "Metro Manila"],
  ["Memory Foam Pillow, Set of 2", "home-living", 499, 999, 18700, 4.8, "Rizal"],
  ["LED String Christmas Lights, 10m Warm White", "home-living", 129, 250, 96000, 4.7, "Metro Manila"],
  ["Dishwashing Liquid Kit, Lemon 1L", "groceries", 89, 120, 206000, 4.9, "Metro Manila"],
  ["Instant Coffee 3-in-1, 30 Sachets", "groceries", 199, 245, 54000, 4.9, "Cebu"],
  ["Building Blocks Set, 500 pcs", "toys-games", 349, 699, 7600, 4.8, "Overseas"],
  ["Remote Control Car, Rechargeable", "toys-games", 599, 1199, 4100, 4.6, "Overseas"],
  ["Canvas Tote Bag with Zipper", "womens-bags", 179, 350, 22000, 4.8, "Metro Manila"],
  ["Mini Crossbody Sling Bag", "womens-bags", 259, 499, 11300, 4.7, "Bulacan"],
  ["Polarized Sunglasses, Cat Eye", "women-accessories", 149, 399, 9800, 4.6, "Overseas"],
  ["Floral Midi Dress, Square Neck", "womens-apparel", 399, 799, 6400, 4.8, "Metro Manila"],
  ["Satin Sleepwear Set for Women", "womens-apparel", 299, 599, 31000, 4.8, "Metro Manila"],
  ["Vitamin C 500mg, 100 Tablets", "health-personal-care", 249, 350, 41000, 4.9, "Metro Manila"],
  ["Gentle Facial Cleanser 150ml", "health-personal-care", 299, 399, 27000, 4.9, "Laguna"],
  ["Matte Lipstick, Long Lasting", "makeup-fragrances", 99, 199, 58000, 4.7, "Metro Manila"],
  ["Oil Based Inspired Perfume 30ml", "makeup-fragrances", 159, 299, 145000, 4.8, "Metro Manila"],
  ["Rechargeable Mini Handheld Fan", "home-appliances", 179, 350, 175000, 4.7, "Metro Manila"],
  ["Electric Air Fryer 5L", "home-appliances", 1899, 3499, 9200, 4.8, "Metro Manila"],
  ["Wireless Mouse, Silent Click", "laptops-computers", 199, 399, 38000, 4.8, "Overseas"],
  ["Mechanical Keyboard, RGB Backlit", "laptops-computers", 1299, 2299, 5100, 4.7, "Metro Manila"],
  ["1080p Dash Cam, Night Vision", "cameras", 899, 1999, 3700, 4.6, "Overseas"],
  ["Yoga Mat 6mm, Non-slip", "sports-travel", 299, 599, 14200, 4.8, "Cavite"],
  ["Leather Bifold Wallet for Men", "mens-bags-accessories", 249, 499, 19800, 4.7, "Metro Manila"],
  ["Canvas Sneakers Low Cut", "mens-shoes", 499, 899, 12000, 4.7, "Bulacan"],
  ["Motorcycle Phone Holder, Anti-shake", "motors", 199, 399, 26000, 4.7, "Overseas"],
];

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const products: Product[] = rows.map(
  ([name, category, price, originalPrice, sold, rating, location], i) => ({
    id: slugify(name),
    name,
    category,
    price,
    originalPrice,
    sold,
    rating,
    location,
    mall: i % 4 === 0,
    freeShipping: i % 3 !== 2,
  }),
);

export const productById = (id: string) => products.find((p) => p.id === id);

export const discountPercent = (p: Product) =>
  Math.round((1 - p.price / p.originalPrice) * 100);

/** Option groups offered on the product page, by category. */
export function variantsFor(category: string): { name: string; options: string[] } | null {
  if (category.includes("apparel")) return { name: "Size", options: ["S", "M", "L", "XL", "2XL"] };
  if (category.includes("shoes")) return { name: "Size", options: ["39", "40", "41", "42", "43", "44"] };
  if (category === "groceries" || category === "health-personal-care") return null;
  return { name: "Color", options: ["Black", "White", "Blue", "Pink"] };
}
