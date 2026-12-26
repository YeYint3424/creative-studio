"use client";

import { useSyncExternalStore } from "react";
import { cartStore } from "@/lib/cart-store";
import { getProduct } from "@/lib/content";

export function useCart() {
  const { lines, isOpen } = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot,
  );

  const items = lines.flatMap((line) => {
    const product = getProduct(line.slug);
    return product
      ? [{ product, quantity: line.quantity, total: product.price * line.quantity }]
      : [];
  });

  return {
    items,
    isOpen,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    total: items.reduce((sum, item) => sum + item.total, 0),
  };
}
