import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { COLLECTIONS, TYPES } from "@/lib/catalog";
import { getProducts, type Product } from "@/lib/shop";

export const metadata: Metadata = { title: "Shop", description: "Handcrafted chocolate bars, boxed chocolates and truffles, brittles, toffees, honeycomb and signature confections from Preston's." };

const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "name", label: "Name: A to Z" },
] as const;

type SP = Promise<{ c?: string; t?: string; sort?: string; stock?: string }>;

export default async function ShopPage({ searchParams }: { searchParams: SP }) {
  const { c, t, sort = "featured", stock } = await searchParams;
  const all = (await getProducts()).filter((p) => p.handle !== "the-box-club");
  const col = COLLECTIONS.find((x) => x.id === c);
  const type = TYPES.find((x) => x.id === t);

  let list: Product[] = all;
  if (col) list = col.handles.map((h) => all.find((p) => p.handle === h)).filter((p): p is Product => !!p);
  if (type) list = list.filter((p) => p.type === type.id);
  if (stock === "1") list = list.filter((p) => p.available);
  if (!col && sort === "featured") list = [...list].sort((a, b) => Number(b.collections.includes("bestsellers")) - Number(a.collections.includes("bestsellers")));
  if (sort === "price-asc") list = [...list].sort((a, b) => a.minPrice - b.minPrice);
  if (sort === "price-desc") list = [...list].sort((a, b) => b.minPrice - a.minPrice);
  if (sort === "name") list = [...list].sort((a, b) => a.title.localeCompare(b.title));

  const title = col?.label ?? type?.label ?? "Shop all";
  const blurb = col?.blurb ?? (type ? null : "Handcrafted in small batches. Find your favorite.");
  const href = (q: Record<string, string | undefined>) => {
    const s = new URLSearchParams(Object.entries({ c, t, sort: sort === "featured" ? undefined : sort, stock, ...q }).filter(([, v]) => v) as [string, string][]);
    return `/shop${s.size ? `?${s}` : ""}`;
  };
  const chip = (on: boolean) => `inline-flex min-h-12 items-center whitespace-nowrap rounded-full border-2 px-4 font-bold ${on ? "border-choc bg-choc text-ivory" : "border-line bg-white hover:border-choc"}`;

  return (
    <>
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 pb-8 pt-8 md:px-6 md:pt-12">
          <p className="t-kicker text-red">Shop</p>
          <h1 className="t-h1 mt-2">{title}</h1>
          {blurb && <p className="t-lede mt-3 max-w-2xl text-muted">{blurb}</p>}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-6 md:px-6">
        <nav aria-label="Product types" className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
          <ul className="flex gap-2 pb-1">
            <li>
              <Link href={href({ t: undefined, c: undefined })} className={chip(!type && !col)} aria-current={!type && !col ? "page" : undefined}>
                All
              </Link>
            </li>
            {TYPES.map((x) => (
              <li key={x.id}>
                <Link href={href({ t: x.id, c: undefined })} className={chip(type?.id === x.id)} aria-current={type?.id === x.id ? "page" : undefined}>
                  {x.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Collections" className="-mx-5 mt-2 overflow-x-auto px-5 md:mx-0 md:px-0">
          <ul className="flex gap-2 pb-1">
            {COLLECTIONS.map((x) => (
              <li key={x.id}>
                <Link href={href({ c: x.id, t: undefined })} className={chip(col?.id === x.id)} aria-current={col?.id === x.id ? "page" : undefined}>
                  {x.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-line py-3">
          <p className="font-bold" role="status">
            {list.length} {list.length === 1 ? "item" : "items"}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Link href={href({ stock: stock === "1" ? undefined : "1" })} className={chip(stock === "1")} aria-pressed={stock === "1"}>
              In stock only
            </Link>
            <details className="relative">
              <summary className={`${chip(false)} cursor-pointer list-none`}>Sort: {SORTS.find((s) => s.id === sort)?.label ?? "Featured"} ▾</summary>
              <ul className="absolute right-0 z-20 mt-2 w-64 rounded-2xl border border-line bg-ivory p-2 shadow-xl">
                {SORTS.map((s) => (
                  <li key={s.id}>
                    <Link href={href({ sort: s.id === "featured" ? undefined : s.id })} className={`flex min-h-12 items-center rounded-xl px-3 font-semibold hover:bg-cream ${s.id === sort ? "text-red" : ""}`}>
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>

        {list.length ? (
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
            {list.map((p, i) => (
              <li key={p.handle}>
                <ProductCard p={p} priority={i < 4} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-16 text-center text-lg">
            Nothing here right now.{" "}
            <Link href="/shop" className="font-bold text-red underline">
              See everything
            </Link>
          </p>
        )}

        <aside className="mt-14 flex flex-col items-start gap-3 rounded-3xl bg-cream p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="t-h3">A little something to look forward to.</p>
            <p className="text-muted">A new assortment from our chocolatier every month.</p>
          </div>
          <Link href="/box-of-the-month" className="btn btn-red">
            Box of the Month
          </Link>
        </aside>
      </div>
    </>
  );
}
