"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart, useCartCount } from "@/lib/cart-store";

export function CartButton() {
  const count = useCartCount();
  return (
    <Link
      href="/cart"
      aria-label={count ? `Shopping cart, ${count} item${count > 1 ? "s" : ""}` : "Shopping cart, empty"}
      className="relative grid size-11 shrink-0 place-items-center text-white transition-opacity duration-100 hover:opacity-85"
    >
      <ShoppingCart className="size-7" strokeWidth={1.75} aria-hidden="true" />
      {count > 0 && (
        <span
          aria-hidden="true"
          className="absolute top-0 right-0 min-w-5 rounded-full border-2 border-brand-strong bg-white px-1 text-center text-xs leading-4 font-medium text-brand-strong"
        >
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}

/** Loads the saved cart from localStorage once, after the first render. */
export function CartHydrator() {
  useEffect(() => {
    void useCart.persist.rehydrate();
  }, []);
  return null;
}
