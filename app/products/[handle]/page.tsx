import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { ProductBuy } from "@/components/ProductBuy";
import { ProductCard } from "@/components/ProductCard";
import { TYPES } from "@/lib/catalog";
import { getProduct, getProducts, related } from "@/lib/shop";
import { SITE } from "@/lib/site";

export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const p = await getProduct((await params).handle);
  return p ? { title: p.title, description: p.description.slice(0, 155) } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const products = await getProducts();
  const p = products.find((x) => x.handle === handle);
  if (!p) notFound();
  const type = TYPES.find((t) => t.id === p.type);
  const more = related(products, p);
  const isBox = p.handle === "the-box-club";

  return (
    <>
      <div className="mx-auto max-w-6xl px-5 pt-5 md:px-6">
        <nav aria-label="Breadcrumb" className="text-muted">
          <Link href="/shop" className="underline-offset-4 hover:underline">
            Shop
          </Link>
          {type && (
            <>
              {" / "}
              <Link href={`/shop?t=${type.id}`} className="underline-offset-4 hover:underline">
                {type.label}
              </Link>
            </>
          )}
        </nav>
      </div>
      <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-14 pt-5 md:grid-cols-2 md:gap-12 md:px-6">
        <Gallery images={p.images} title={p.title} />
        <div>
          {p.original ? <p className="t-kicker text-red">Preston&rsquo;s Original · 1946 recipe</p> : <p className="t-kicker text-red">Handcrafted in-house</p>}
          <h1 className="t-h1 mt-2 text-balance">{p.title}</h1>
          <div className="mt-4">
            {isBox ? (
              <Link href="/box-of-the-month" className="btn btn-red !min-h-14 !text-lg">
                Choose one-time or monthly
              </Link>
            ) : (
              <ProductBuy p={p} />
            )}
          </div>

          <dl className="mt-8 divide-y divide-line border-y border-line">
            {p.description && (
              <div className="py-5">
                <dt className="text-lg font-bold">About</dt>
                <dd className="mt-2 text-lg leading-relaxed">{p.description}</dd>
              </div>
            )}
            {p.size && (
              <div className="py-5">
                <dt className="text-lg font-bold">Size</dt>
                <dd className="mt-1 text-lg">{p.size}</dd>
              </div>
            )}
            <div className="py-5">
              <dt className="text-lg font-bold">Ingredients</dt>
              <dd className="mt-2 leading-relaxed">
                {p.ingredients ?? (
                  <span className="text-muted">
                    Ask us about ingredients:{" "}
                    <a href={SITE.tel} className="font-bold text-choc underline">
                      {SITE.phone}
                    </a>
                  </span>
                )}
              </dd>
            </div>
            <div className="py-5">
              <dt className="text-lg font-bold">Allergens</dt>
              <dd className="mt-2 leading-relaxed">{p.allergens ?? <span className="text-muted">Made in a kitchen that handles milk, nuts, soy, eggs and wheat. Ask us if you have an allergy.</span>}</dd>
            </div>
            <div className="py-5">
              <dt className="text-lg font-bold">Shipping &amp; storage</dt>
              <dd className="mt-2 leading-relaxed">
                We ship Monday to Thursday so chocolate isn&rsquo;t left sitting in a warehouse over the weekend. Please make sure someone can bring the package inside when it arrives. Keep chocolate cool and dry, away from sunlight.{" "}
                <Link href="/shipping" className="font-bold underline">
                  Shipping details
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {more.length > 0 && (
        <section className="bg-cream py-12 md:py-16">
          <div className="mx-auto max-w-6xl px-5 md:px-6">
            <h2 className="t-h2">You may also like</h2>
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6">
              {more.map((x) => (
                <li key={x.handle}>
                  <ProductCard p={x} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
