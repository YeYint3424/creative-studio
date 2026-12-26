import { getProduct } from "@/lib/content";
import type { CartLine } from "@/types";

export interface CartState {
  lines: CartLine[];
  isOpen: boolean;
}

const KEY = "odile-renn-cart";
export const MAX_QUANTITY = 10;

const EMPTY: CartState = { lines: [], isOpen: false };
let state = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

const clamp = (n: number) => Math.min(MAX_QUANTITY, Math.max(1, Math.floor(n)));

/** Storage can hold anything, so keep only lines that still make sense. */
function read(): CartLine[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    return parsed.flatMap((entry): CartLine[] => {
      if (typeof entry !== "object" || entry === null) return [];
      const { slug, quantity } = entry as Record<string, unknown>;
      if (typeof slug !== "string" || seen.has(slug) || !getProduct(slug)) return [];
      if (typeof quantity !== "number" || !Number.isFinite(quantity)) return [];
      seen.add(slug);
      return [{ slug, quantity: clamp(quantity) }];
    });
  } catch {
    return [];
  }
}

function set(next: Partial<CartState>) {
  state = { ...state, ...next };
  if (next.lines) {
    try {
      localStorage.setItem(KEY, JSON.stringify(next.lines));
    } catch {
      // Private mode or full storage: the cart still works for this visit.
    }
  }
  listeners.forEach((listener) => listener());
}

function onStorage(event: StorageEvent) {
  if (event.key !== KEY && event.key !== null) return;
  state = { ...state, lines: read() };
  listeners.forEach((listener) => listener());
}

export const cartStore = {
  subscribe(listener: () => void) {
    if (listeners.size === 0) window.addEventListener("storage", onStorage);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) window.removeEventListener("storage", onStorage);
    };
  },
  getSnapshot(): CartState {
    if (!loaded) {
      loaded = true;
      state = { ...state, lines: read() };
    }
    return state;
  },
  getServerSnapshot: (): CartState => EMPTY,

  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  add(slug: string, quantity = 1) {
    const { lines } = cartStore.getSnapshot();
    const exists = lines.some((line) => line.slug === slug);
    set({
      isOpen: true,
      lines: exists
        ? lines.map((line) =>
            line.slug === slug
              ? { ...line, quantity: clamp(line.quantity + quantity) }
              : line,
          )
        : [...lines, { slug, quantity: clamp(quantity) }],
    });
  },
  setQuantity(slug: string, quantity: number) {
    set({
      lines: state.lines.map((line) =>
        line.slug === slug ? { ...line, quantity: clamp(quantity) } : line,
      ),
    });
  },
  remove(slug: string) {
    set({ lines: state.lines.filter((line) => line.slug !== slug) });
  },
  clear: () => set({ lines: [] }),
};
