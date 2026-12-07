"use client";

import Link from "next/link";
import { priceLabel } from "@/lib/format";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/shop";
import { ProductImage } from "./ProductImage";

/** Product tile: whole photo, name, price, and one big button (quick add, or choose options). */
export function ProductCard({ p, sizes = "(min-width: 1024px) 23vw, (min-width: 768px) 30vw, 46vw", priority }: { p: Product; sizes?: string; priority?: boolean }) {
  const { add } = useCart();
  const single = p.variants.length === 1;
  const v = p.variants[0];
  const href = `/products/${p.handle}`;

  return (
    <div className="flex h-full flex-col">
      <Link href={href} className="group block">
        <span className="relative block aspect-square overflow-hidden rounded-2xl border border-line bg-white">
          <ProductImage src={p.images[0]} alt={p.title} sizes={sizes} priority={priority} className="transition-transform duration-300 group-hover:scale-[1.03]" />
          {p.original && <span className="absolute left-2 top-2 rounded-full bg-red px-2.5 py-1 text-xs font-bold text-ivory">Original 1946 recipe</span>}
          {!p.available && <span className="absolute left-2 top-2 rounded-full bg-choc px-2.5 py-1 text-xs font-bold text-ivory">Sold out</span>}
        </span>
        <span className="mt-3 block text-[1.08rem] font-bold leading-snug group-hover:underline">{p.title}</span>
        <span className={`mt-0.5 block text-[1.08rem] tabular-nums ${p.available ? "" : "text-sold line-through"}`}>{priceLabel(p.minPrice, p.maxPrice)}</span>
      </Link>
      <div className="mt-auto pt-3">
        {!p.available ? (
          <span className="btn w-full cursor-not-allowed border-2 border-line text-sold">Sold out</span>
        ) : single ? (
          <button
            type="button"
            className="btn btn-red w-full"
            aria-label={`Add ${p.title} to cart`}
            onClick={() => add({ variantId: v.id, handle: p.handle, title: p.title, variantTitle: v.title, price: v.price, image: p.images[0] ?? "" })}
          >
            Add to cart
          </button>
        ) : (
          <Link href={href} className="btn btn-red w-full" aria-label={`Choose options for ${p.title}`}>
            Choose options
          </Link>
        )}
      </div>
    </div>
  );
}
