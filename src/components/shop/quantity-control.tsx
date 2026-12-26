"use client";

import { Minus, Plus } from "lucide-react";
import { MAX_QUANTITY } from "@/lib/cart-store";

interface QuantityControlProps {
  value: number;
  onChange: (value: number) => void;
  /** Product name, for screen readers. */
  name: string;
}

export function QuantityControl({ value, onChange, name }: QuantityControlProps) {
  const button =
    "flex size-11 items-center justify-center transition-colors hover:bg-ink hover:text-paper disabled:pointer-events-none disabled:opacity-30";
  return (
    <div className="inline-flex items-center border border-line" role="group" aria-label={`Quantity of ${name}`}>
      <button
        type="button"
        className={button}
        aria-label="Decrease quantity"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        <Minus size={14} />
      </button>
      <span aria-live="polite" className="w-8 text-center tabular-nums">
        {value}
      </span>
      <button
        type="button"
        className={button}
        aria-label="Increase quantity"
        disabled={value >= MAX_QUANTITY}
        onClick={() => onChange(value + 1)}
      >
        <Plus size={14} />
      </button>
    </div>
  );
}
