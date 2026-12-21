import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { PhotoPlaceholder, ProductImage } from "@/components/ProductImage";
import { SectionHead } from "@/components/Section";
import { COLLECTIONS, TYPES } from "@/lib/catalog";
import { money } from "@/lib/format";
import { getProducts, inCollection } from "@/lib/shop";
import { SITE } from "@/lib/site";

const HERO_IMG = "https://prestonscandyshop.com/cdn/shop/files/DSC6376.jpg"; // heart box, from the current shop site
const CRAFT_IMG = "https://prestonscandyshop.com/cdn/shop/files/Javier-photo.png"; // Javier pouring chocolate

export default async function Home() {
  const products = await getProducts();
  const best = inCollection(products, "bestsellers");
  const originals = inCollection(products, "originals");
  const gifts = inCollection(products, "gifts").filter((p) => p.handle !== "the-box-club").slice(0, 4);
  const box = products.find((p) => p.handle === "the-box-club");
  const boxPlan = box?.variants[0]?.sellingPlans[0];
  const tiles = [
    ...TYPES.map((t) => ({ href: `/shop?t=${t.id}`, label: t.label, img: products.find((p) => p.handle === t.handles[0])?.images[0] })),
    ...(["gifts", "seasonal"] as const).map((id) => {
      const c = COLLECTIONS.find((x) => x.id === id)!;
      return { href: `/shop?c=${id}`, label: c.label, img: products.find((p) => p.handle === c.handles[0])?.images[0] };
    }),
  ];

  return (
    <>
      {/* Hero: product first */}
      <section className="bg-ivory">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 pb-10 pt-6 md:grid-cols-2 md:items-center md:gap-12 md:px-6 md:pb-16 md:pt-12">
          <div className="relative md:order-2">
            <div aria-hidden className="absolute -inset-2 rounded-[2rem] bg-red md:-inset-4" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-white md:aspect-square">
              <ProductImage src={HERO_IMG} alt="A heart box of assorted Preston's chocolates" sizes="(min-width: 768px) 48vw, 92vw" priority className="!object-cover" />
            </div>
          </div>
          <div>
            <p className="t-kicker text-red">Sweet Since 1946.</p>
            <h1 className="t-display mt-3 text-balance">Handmade chocolates &amp; candies.</h1>
            <p className="t-lede mt-4 text-muted">Made by hand in small batches at our Burlingame candy shop since 1946, and shipped right to your door.</p>
            <div className="mt-6 grid gap-3 sm:flex">
              <Link href="/shop?c=bestsellers" className="btn btn-red !min-h-14 !text-lg">
                Shop bestsellers
              </Link>
              <Link href="/box-of-the-month" className="btn btn-line !min-h-14 !text-lg">
                Box of the Month
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bg-cream py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-5 md:px-6">
          <SectionHead kicker="Find your favorite." title="Our bestsellers" link={{ href: "/shop", label: "Shop all" }} />
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6">
            {best.map((p, i) => (
              <li key={p.handle}>
                <ProductCard p={p} priority={i < 2} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Shop by category */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-5 md:px-6">
          <SectionHead kicker="Shop" title="Something for every sweet tooth" />
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {tiles.map((t) => (
              <li key={t.href}>
                <Link href={t.href} className="group block overflow-hidden rounded-3xl border border-line bg-white">
                  <span className="block aspect-[4/3]">
                    <ProductImage src={t.img} alt="" sizes="(min-width: 768px) 30vw, 46vw" className="!object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                  </span>
                  <span className="flex min-h-16 items-center justify-between gap-2 px-3 py-3 text-base font-bold leading-snug min-[400px]:px-4 min-[400px]:text-lg">
                    {t.label}
                    <span aria-hidden className="text-red">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Preston's Originals */}
      <section className="bg-red text-ivory">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-[1fr_1.2fr] md:items-center md:px-6 md:py-20">
          <div>
            <p className="t-kicker text-ivory/85">Preston&rsquo;s Originals</p>
            <h2 className="t-h1 mt-3">Where it all began.</h2>
            <p className="t-lede mt-4 text-ivory/90">Our honeycomb and peppermint chews are still made from the original 1946 recipes, by hand, in small batches.</p>
            <Link href="/shop?c=originals" className="btn btn-ivory mt-6 !min-h-14 !text-lg">
              Shop the Originals
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-4 text-choc">
            {originals.map((p) => (
              <li key={p.handle} className="rounded-3xl bg-ivory p-3">
                <ProductCard p={p} sizes="(min-width: 768px) 25vw, 44vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Box of the Month */}
      {box && (
        <section className="bg-cream">
          <div aria-hidden className="stripes h-3" />
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-2 md:items-center md:px-6 md:py-20">
            <Link href="/box-of-the-month" className="block aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-white">
              <ProductImage src={box.images[0]} alt="Preston's Box of the Month" sizes="(min-width: 768px) 46vw, 92vw" />
            </Link>
            <div>
              <p className="t-kicker text-red">Box of the Month</p>
              <h2 className="t-h1 mt-3">A little something to look forward to.</h2>
              <p className="t-lede mt-4 text-muted">A different assortment every month, personally selected by our chocolatier. Familiar favorites, seasonal confections and new creations.</p>
              <p className="mt-4 text-lg">
                <strong>{money(box.minPrice)}</strong> one time{boxPlan && <> · <strong>{money(boxPlan.price)}</strong> a month when you subscribe</>}
              </p>
              <Link href="/box-of-the-month" className="btn btn-red mt-6 !min-h-14 !text-lg">
                Get your box
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Gifting */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-5 md:px-6">
          <SectionHead kicker="Gifting" title="Good taste makes a great gift." link={{ href: "/shop?c=gifts", label: "Shop gifts" }} />
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6">
            {gifts.map((p) => (
              <li key={p.handle}>
                <ProductCard p={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="bg-choc text-ivory">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-2 md:items-center md:px-6 md:py-20">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl md:aspect-[4/4.4]">
            <ProductImage src={CRAFT_IMG} alt="Our chocolatier, Javier Santiago, pouring melted chocolate" sizes="(min-width: 768px) 46vw, 92vw" className="!bg-choc !object-cover" />
          </div>
          <div>
            <p className="t-kicker text-cherry">Still made by hand.</p>
            <h2 className="t-h1 mt-3">Made by hand. Packed by hand. Always in small batches.</h2>
            <p className="t-lede mt-4 text-ivory/85">
              Led by chocolatier Javier Santiago, we make our chocolates and confections in small batches, keeping the original recipes and adding new flavors and creations along the way.
            </p>
            <Link href="/our-story" className="btn btn-ivory mt-6 !min-h-14 !text-lg">
              Our story
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial (from the brief) */}
      <section className="py-14 md:py-20">
        <figure className="mx-auto max-w-3xl px-5 text-center md:px-6">
          <p aria-hidden className="font-serif text-7xl leading-none text-cherry">&ldquo;</p>
          <blockquote className="font-serif text-2xl leading-snug md:text-3xl">
            Thinking of Preston&rsquo;s brings back warm memories of my early childhood. I would walk there with my mom&hellip; I absolutely love that store.
          </blockquote>
          <figcaption className="mt-4 text-muted">A longtime Preston&rsquo;s customer</figcaption>
          {/* TODO(Preston's): add more customer testimonials (with permission) */}
          <Link href="/our-story#memories" className="mt-6 inline-flex min-h-12 items-center font-bold text-red underline-offset-4 hover:underline">
            Share your Preston&rsquo;s memory →
          </Link>
        </figure>
      </section>

      {/* Custom orders */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-2 md:items-center md:px-6 md:py-20">
          <div>
            <p className="t-kicker text-red">Custom orders</p>
            <h2 className="t-h1 mt-3">Good chocolate. Your occasion.</h2>
            <p className="t-lede mt-4 text-muted">Custom chocolates, personalized shapes and logos, wedding favors and corporate gifts, handcrafted just for you.</p>
            <div className="mt-6 grid gap-3 sm:flex">
              <Link href="/custom-orders" className="btn btn-dark !min-h-14 !text-lg">
                Request a custom order
              </Link>
              <Link href="/fundraising" className="btn btn-line !min-h-14 !text-lg">
                Fundraisers
              </Link>
            </div>
          </div>
          <PhotoPlaceholder label="Custom & logo chocolates" className="aspect-[4/3] rounded-3xl" />
        </div>
      </section>

      {/* Visit */}
      <section className="py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-2 md:items-center md:px-6">
          <PhotoPlaceholder label="Storefront & neon sign" className="aspect-[4/3] rounded-3xl md:order-2" />
          <div>
            <p className="t-kicker text-red">Visit us</p>
            <h2 className="t-h1 mt-3">Come on in.</h2>
            <p className="t-lede mt-4 text-muted">Our original candy shop, with chocolates and confections in the case and ice cream at the counter.</p>
            <p className="mt-4 text-xl font-bold">
              {SITE.street}, {SITE.city}, {SITE.region}
            </p>
            <p className="text-lg">
              <a href={SITE.tel} className="underline underline-offset-4">
                {SITE.phone}
              </a>
            </p>
            {SITE.hours && (
              <ul className="mt-3 text-lg">
                {SITE.hours.map((h) => (
                  <li key={h.days}>
                    <span className="font-bold">{h.days}:</span> {h.time}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-6 grid gap-3 sm:flex">
              <a href={SITE.maps} target="_blank" rel="noopener" className="btn btn-red !min-h-14 !text-lg">
                Get directions
              </a>
              <Link href="/ice-cream" className="btn btn-line !min-h-14 !text-lg">
                Ice cream menu
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
