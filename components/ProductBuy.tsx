"use client";

import { useState } from "react";
import { money } from "@/lib/format";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/shop";
import { QtyStepper } from "./Sheet";

/** Price, options, quantity and Add to cart. Sold-out options are shown but can't be picked. */
export function ProductBuy({ p }: { p: Product }) {
  const { add } = useCart();
  const first = p.variants.find((v) => v.available) ?? p.variants[0];
  const [vid, setVid] = useState(first.id);
  const [qty, setQty] = useState(1);
  const v = p.variants.find((x) => x.id === vid) ?? first;
  const choices = p.variants.length > 1;

  return (
    <div>
      <p className="text-3xl font-bold tabular-nums">{money(v.price)}</p>
      {choices && (
        <fieldset className="mt-6">
          <legend className="text-lg font-bold">Choose one</legend>
          <div className="mt-2 grid gap-2" role="radiogroup" aria-label="Options">
            {p.variants.map((x) => (
              <button
                key={x.id}
                type="button"
                role="radio"
                aria-checked={x.id === vid}
                disabled={!x.available}
                onClick={() => setVid(x.id)}
                className={`flex min-h-14 items-center justify-between gap-3 rounded-2xl border-2 px-4 text-left text-lg ${x.id === vid ? "border-choc bg-choc text-ivory" : "border-line bg-white"} disabled:cursor-not-allowed disabled:opacity-45`}
              >
                <span className="flex items-center gap-3">
                  <span aria-hidden className={`grid h-6 w-6 place-items-center rounded-full border-2 ${x.id === vid ? "border-ivory" : "border-choc/40"}`}>
                    {x.id === vid && <span className="h-3 w-3 rounded-full bg-ivory" />}
                  </span>
                  {x.title}
                </span>
                <span className="tabular-nums">{x.available ? money(x.price) : "Sold out"}</span>
              </button>
            ))}
          </div>
        </fieldset>
      )}
      {v.available ? (
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <QtyStepper value={qty} onChange={setQty} label="Quantity" />
          <button
            type="button"
            className="btn btn-red min-w-[10rem] flex-1 !min-h-14 !text-lg whitespace-nowrap"
            onClick={() => add({ variantId: v.id, handle: p.handle, title: p.title, variantTitle: v.title, price: v.price, image: p.images[0] ?? "" }, qty)}
          >
            Add to cart
          </button>
        </div>
      ) : (
        <p className="mt-6 rounded-2xl bg-cream px-4 py-3 text-lg font-bold">Sold out for now. Check back soon, or call the shop to ask.</p>
      )}
    </div>
  );
}
