"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { QuantityControl } from "@/components/shop/quantity-control";
import { Modal } from "@/components/ui/modal";
import { TextButton } from "@/components/ui/text-button";
import { TransitionLink } from "@/components/ui/transition-link";
import { useCart } from "@/hooks/use-cart";
import { cartStore } from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";

export function CartDrawer() {
  const { items, isOpen, total, count } = useCart();

  return (
    <Modal open={isOpen} onClose={cartStore.close} label="Cart">
      <motion.div
        className="absolute inset-y-0 right-0 flex w-full max-w-[30rem] flex-col bg-paper"
        variants={{ closed: { x: "100%" }, open: { x: "0%" } }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center justify-between px-5 pt-3">
          <h2 className="text-lead">
            Cart <sup className="text-[0.5em] tabular-nums">{count}</sup>
          </h2>
          <button
            type="button"
            onClick={cartStore.close}
            aria-label="Close cart"
            className="-mr-2.5 flex size-11 items-center justify-center"
          >
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col justify-end gap-6 p-5">
            <p className="text-lead">Nothing in here yet.</p>
            <TransitionLink
              href="/shop"
              beforeNavigate={cartStore.close}
              className="ink-link self-start text-lg"
            >
              Browse the shop
            </TransitionLink>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-x-hidden overflow-y-auto px-5 pt-4">
              <AnimatePresence initial={false}>
                {items.map(({ product, quantity, total: lineTotal }) => (
                  <motion.li
                    key={product.slug}
                    exit={{ opacity: 0, x: 40, height: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="flex gap-4 border-t border-line py-4">
                      <div className="relative aspect-4/5 w-24 shrink-0 bg-well">
                        <Image
                          src={product.images[0].src}
                          alt=""
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex justify-between gap-3">
                          <TransitionLink
                            href={`/shop/${product.slug}`}
                            beforeNavigate={cartStore.close}
                            className="font-medium"
                          >
                            {product.name}
                          </TransitionLink>
                          <span className="tabular-nums">{formatPrice(lineTotal)}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <QuantityControl
                            name={product.name}
                            value={quantity}
                            onChange={(value) => cartStore.setQuantity(product.slug, value)}
                          />
                          <button
                            type="button"
                            onClick={() => cartStore.remove(product.slug)}
                            aria-label={`Remove ${product.name}`}
                            className="min-h-11 text-sm text-mute underline underline-offset-4 hover:text-ink"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            <div className="border-t border-ink p-5">
              <div className="flex items-baseline justify-between text-lead" aria-live="polite">
                <span>Total</span>
                <span className="tabular-nums">{formatPrice(total)}</span>
              </div>
              <p className="mt-1 text-sm text-mute">
                This is a demonstration shop, so there is no checkout.
              </p>
              <div className="mt-5 flex items-center gap-5">
                <TextButton className="flex-1" onClick={cartStore.close}>
                  Continue shopping
                </TextButton>
                <button
                  type="button"
                  onClick={cartStore.clear}
                  className="min-h-11 text-sm text-mute underline underline-offset-4 hover:text-ink"
                >
                  Empty cart
                </button>
              </div>
            </div>
          </>
        )}
      </motion.div>
    </Modal>
  );
}
