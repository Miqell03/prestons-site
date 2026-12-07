"use client";

import Link from "next/link";
import { money } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { ProductImage } from "./ProductImage";

/** "You may also like": photo, name, price, one-tap Add. */
export function Upsell({ n = 3, title = "You may also like" }: { n?: number; title?: string }) {
  const { picks, items, add } = useCart();
  const inCart = new Set(items.map((i) => i.handle));
  const list = picks.filter((p) => !inCart.has(p.handle)).slice(0, n);
  if (!list.length) return null;
  return (
    <section aria-label={title} className="mt-6">
      <h3 className="text-lg font-bold">{title}</h3>
      <ul className="mt-3 grid gap-3">
        {list.map((p) => (
          <li key={p.variantId} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-2.5">
            <Link href={`/products/${p.handle}`} className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl" aria-label={`See ${p.title}`}>
              <ProductImage src={p.image} alt="" sizes="80px" />
            </Link>
            <div className="min-w-0 flex-1">
              <p className="font-bold leading-snug">{p.title}</p>
              <p className="tabular-nums text-muted">{money(p.price)}</p>
            </div>
            <button type="button" onClick={() => add(p)} className="btn btn-dark !min-h-12 shrink-0 !px-5" aria-label={`Add ${p.title} to cart`}>
              Add
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
