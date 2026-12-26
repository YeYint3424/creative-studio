"use client";

import { useState } from "react";
import { QuantityControl } from "@/components/shop/quantity-control";
import { TextButton } from "@/components/ui/text-button";
import { cartStore } from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types";

export function AddToCart({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  return (
    <div className="flex flex-col gap-3 [&>[role=group]]:self-start">
      <QuantityControl name={product.name} value={quantity} onChange={setQuantity} />
      <TextButton
        className="flex items-center justify-between"
        onClick={() => {
          cartStore.add(product.slug, quantity);
          setQuantity(1);
        }}
      >
        <span>Add to cart</span>
        <span className="tabular-nums">{formatPrice(product.price * quantity)}</span>
      </TextButton>
    </div>
  );
}
