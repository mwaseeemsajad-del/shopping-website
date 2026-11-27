"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  productId: string;
  /** Chosen option, e.g. "M" or "Black"; "" when the product has none. */
  variant: string;
  qty: number;
  selected: boolean;
};

type CartState = {
  items: CartItem[];
  add: (productId: string, variant: string, qty: number) => void;
  setQty: (productId: string, variant: string, qty: number) => void;
  remove: (productId: string, variant: string) => void;
  toggle: (productId: string, variant: string) => void;
  toggleAll: (selected: boolean) => void;
  removeSelected: () => void;
};

export const MAX_QTY = 99;

const same = (i: CartItem, productId: string, variant: string) =>
  i.productId === productId && i.variant === variant;

const clamp = (qty: number) => Math.min(MAX_QTY, Math.max(1, Math.floor(qty) || 1));

/**
 * Cart saved in localStorage under "anais-cart".
 * `skipHydration`: the saved cart is loaded by <CartHydrator /> after the first
 * render, so server and client HTML match.
 */
export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (productId, variant, qty) =>
        set((s) =>
          s.items.some((i) => same(i, productId, variant))
            ? { items: s.items.map((i) => (same(i, productId, variant) ? { ...i, qty: clamp(i.qty + qty) } : i)) }
            : { items: [...s.items, { productId, variant, qty: clamp(qty), selected: true }] },
        ),
      setQty: (productId, variant, qty) =>
        set((s) => ({ items: s.items.map((i) => (same(i, productId, variant) ? { ...i, qty: clamp(qty) } : i)) })),
      remove: (productId, variant) =>
        set((s) => ({ items: s.items.filter((i) => !same(i, productId, variant)) })),
      toggle: (productId, variant) =>
        set((s) => ({ items: s.items.map((i) => (same(i, productId, variant) ? { ...i, selected: !i.selected } : i)) })),
      toggleAll: (selected) => set((s) => ({ items: s.items.map((i) => ({ ...i, selected })) })),
      removeSelected: () => set((s) => ({ items: s.items.filter((i) => !i.selected) })),
    }),
    { name: "anais-cart", skipHydration: true },
  ),
);

/** Number of distinct items, shown on the header cart badge. */
export const useCartCount = () => useCart((s) => s.items.length);
