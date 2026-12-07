import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { PageTitle } from "@/components/Section";
import { getProducts } from "@/lib/shop";

export const metadata: Metadata = { title: "Search" };

export default async function Search({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = ((await searchParams).q ?? "").trim();
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const results = words.length
    ? (await getProducts()).filter((p) => {
        const hay = `${p.title} ${p.description} ${p.ingredients ?? ""}`.toLowerCase();
        return words.every((w) => hay.includes(w));
      })
    : [];
  return (
    <>
      <PageTitle kicker="Search" title={q ? `Results for “${q}”` : "Search our shop"} />
      <section className="mx-auto max-w-6xl px-5 pb-16 md:px-6">
        <form action="/search" role="search" className="flex max-w-2xl gap-3">
          <label htmlFor="q" className="sr-only">
            Search
          </label>
          <input id="q" name="q" type="search" defaultValue={q} placeholder="Try honeycomb, toffee, dark chocolate…" className="field" autoFocus={!q} />
          <button type="submit" className="btn btn-red">
            Search
          </button>
        </form>
        {q && (
          <>
            <p className="mt-6 font-bold" role="status">
              {results.length} {results.length === 1 ? "result" : "results"}
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
              {results.map((p) => (
                <li key={p.handle}>
                  <ProductCard p={p} />
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </>
  );
}
