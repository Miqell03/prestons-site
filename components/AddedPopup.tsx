"use client";

import { money } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { ProductImage } from "./ProductImage";
import { CloseButton, Sheet } from "./Sheet";
import { Upsell } from "./Upsell";

/** Right after "Add to cart": what was added, Checkout now, Keep shopping, and a few things to add next. */
export function AddedPopup() {
  const { added, closeAdded, count, subtotal, checkout, openCart } = useCart();
  return (
    <Sheet open={!!added} onClose={closeAdded} labelledBy="added-title">
      {added && (
        <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-6 pt-4 md:px-8 md:pt-6">
          <div className="flex items-center justify-between gap-3">
            <h2 id="added-title" className="flex items-center gap-2 font-sans text-2xl font-bold">
              <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full bg-[#1f7a3a] text-white">✓</span>
              Added to your cart
            </h2>
            <CloseButton onClick={closeAdded} />
          </div>
          <div className="mt-5 flex items-center gap-4 rounded-2xl bg-cream p-3">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl">
              <ProductImage src={added.image} alt="" sizes="96px" />
            </div>
            <div className="min-w-0">
              <p className="text-lg font-bold leading-snug">{added.title}</p>
              {added.variantTitle && <p className="text-muted">{added.variantTitle}</p>}
              <p className="tabular-nums text-muted">
                {added.qty} × {money(added.price)}
              </p>
            </div>
          </div>
          <p className="mt-4 text-muted">
            Your cart: {count} {count === 1 ? "item" : "items"} · <strong className="tabular-nums text-choc">{money(subtotal)}</strong>
          </p>
          <div className="mt-4 grid gap-3">
            {checkout && (
              <a href={checkout} className="btn btn-red !min-h-14 !text-lg">
                Checkout now
              </a>
            )}
            <button type="button" onClick={closeAdded} className="btn btn-line !min-h-14 !text-lg">
              Keep shopping
            </button>
            <button type="button" onClick={openCart} className="mx-auto min-h-12 px-4 font-bold underline underline-offset-4">
              View cart
            </button>
          </div>
          <Upsell title="Goes well with this" />
        </div>
      )}
    </Sheet>
  );
}
