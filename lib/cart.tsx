"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { checkoutUrl } from "./format";

/** What the cart needs to show a line without refetching the product. */
export type CartItem = { variantId: number; handle: string; title: string; variantTitle: string; price: number; image: string; qty: number };
/** One-tap suggestions for the "You may also like" lists. */
export type Pick = Omit<CartItem, "qty"> & { type?: string | null };

type Cart = {
  items: CartItem[];
  count: number;
  subtotal: number;
  checkout: string | null;
  add: (item: Omit<CartItem, "qty">, qty?: number) => void;
  setQty: (variantId: number, qty: number) => void;
  open: boolean;
  openCart: () => void;
  closeCart: () => void;
  /** the "Added to your cart" pop-up */
  added: CartItem | null;
  closeAdded: () => void;
  picks: Pick[];
};

const Ctx = createContext<Cart | null>(null);
const KEY = "prestons:cart:v1";

export function CartProvider({ children, picks }: { children: ReactNode; picks: Pick[] }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);
  const [added, setAdded] = useState<CartItem | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {}
  }, [items, loaded]);

  const add = useCallback((item: Omit<CartItem, "qty">, qty = 1) => {
    setItems((prev) => {
      const found = prev.find((i) => i.variantId === item.variantId);
      return found
        ? prev.map((i) => (i.variantId === item.variantId ? { ...i, qty: Math.min(99, i.qty + qty) } : i))
        : [...prev, { ...item, qty }];
    });
    setOpen(false);
    setAdded({ ...item, qty });
  }, []);

  const setQty = useCallback((variantId: number, qty: number) => {
    setItems((prev) => (qty <= 0 ? prev.filter((i) => i.variantId !== variantId) : prev.map((i) => (i.variantId === variantId ? { ...i, qty: Math.min(99, qty) } : i))));
  }, []);

  const value = useMemo<Cart>(
    () => ({
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      subtotal: items.reduce((n, i) => n + i.qty * i.price, 0),
      checkout: checkoutUrl(items.map((i) => ({ variantId: i.variantId, qty: i.qty }))),
      add,
      setQty,
      open,
      openCart: () => {
        setAdded(null);
        setOpen(true);
      },
      closeCart: () => setOpen(false),
      added,
      closeAdded: () => setAdded(null),
      picks,
    }),
    [items, add, setQty, open, added, picks],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside <CartProvider>");
  return c;
}
