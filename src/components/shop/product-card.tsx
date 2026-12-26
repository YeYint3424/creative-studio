"use client";

import Image from "next/image";
import { TransitionLink } from "@/components/ui/transition-link";
import { cartStore } from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types";

const SIZES = "(min-width: 1024px) 33vw, 50vw";

export function ProductCard({ product, eager = false }: { product: Product; eager?: boolean }) {
  const [front, back] = product.images;
  return (
    <article className="group">
      <TransitionLink
        href={`/shop/${product.slug}`}
        data-cursor="View"
        className="relative block aspect-4/5 overflow-hidden bg-well"
      >
        <Image
          src={front.src}
          alt={front.alt}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes={SIZES}
          className="object-cover transition-transform duration-1000 ease-swift group-hover:scale-[1.03]"
        />
        {back && (
          <Image
            src={back.src}
            alt=""
            fill
            sizes={SIZES}
            className="hidden object-cover transition-[clip-path] duration-700 ease-shut [clip-path:inset(100%_0_0_0)] group-hover:[clip-path:inset(0)] pointer-fine:block"
          />
        )}
      </TransitionLink>
      <div className="mt-3 flex flex-wrap items-start justify-between gap-x-4">
        <h2 className="font-medium">
          <TransitionLink href={`/shop/${product.slug}`}>
            {product.name}
          </TransitionLink>
        </h2>
        <p className="tabular-nums">{formatPrice(product.price)}</p>
      </div>
      <button
        type="button"
        onClick={() => cartStore.add(product.slug)}
        aria-label={`Add ${product.name} to cart`}
        className="min-h-11 text-mute underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink md:min-h-8"
      >
        Add to cart
      </button>
    </article>
  );
}
