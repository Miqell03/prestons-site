"use client";

import Link from "next/link";
import { money } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { ProductImage } from "./ProductImage";
import { CloseButton, QtyStepper, Sheet } from "./Sheet";
import { Upsell } from "./Upsell";

export function CartDrawer() {
  const { open, closeCart, items, count, subtotal, setQty, checkout } = useCart();
  return (
    <Sheet open={open} onClose={closeCart} labelledBy="cart-title" side="right">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
        <div>
          <h2 id="cart-title" className="font-sans text-2xl font-bold">Your cart</h2>
          <p className="text-muted">{count ? `${count} ${count === 1 ? "item" : "items"}` : "Nothing in it yet"}</p>
        </div>
        <CloseButton onClick={closeCart} />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
        {!items.length ? (
          <div className="py-8 text-center">
            <p className="text-xl font-bold">Your cart is empty</p>
            <Link href="/shop" onClick={closeCart} className="btn btn-red mt-5">
              Start shopping
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {items.map((i) => (
              <li key={i.variantId} className="flex gap-4 py-4">
                <Link href={`/products/${i.handle}`} onClick={closeCart} className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-line">
                  <ProductImage src={i.image} alt="" sizes="80px" />
                </Link>
                <div className="min-w-0 flex-1">
                  <p className="font-bold leading-snug">{i.title}</p>
                  {i.variantTitle && <p className="text-muted">{i.variantTitle}</p>}
                  <p className="tabular-nums text-muted">
                    {money(i.price)}
                    {i.qty > 1 && <> · {money(i.price * i.qty)}</>}
                  </p>
                  <div className="mt-2">
                    <QtyStepper value={i.qty} onChange={(n) => setQty(i.variantId, n)} min={0} label={`How many ${i.title}`} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
        <Upsell n={items.length ? 2 : 3} title={items.length ? "Goes well with your order" : "Our bestsellers"} />
      </div>
      <div className="border-t border-line bg-cream px-5 py-4">
        <div className="flex items-baseline justify-between text-lg">
          <span className="font-bold">Subtotal</span>
          <span className="text-xl font-bold tabular-nums">{money(subtotal)}</span>
        </div>
        <p className="mt-1 text-sm text-muted">Shipping and taxes are calculated at checkout. We ship Monday to Thursday so nothing melts.</p>
        {checkout ? (
          <a href={checkout} className="btn btn-red mt-3 w-full !min-h-14 !text-lg">
            Checkout now
          </a>
        ) : (
          <span className="btn mt-3 w-full cursor-not-allowed bg-line text-muted">Checkout</span>
        )}
        <p className="mt-2 text-center text-sm text-muted">Secure checkout with Shop Pay, Apple Pay, Google Pay and cards.</p>
      </div>
    </Sheet>
  );
}
