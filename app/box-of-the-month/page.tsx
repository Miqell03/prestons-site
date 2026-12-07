import type { Metadata } from "next";
import Link from "next/link";
import { ProductBuy } from "@/components/ProductBuy";
import { ProductImage } from "@/components/ProductImage";
import { money, subscribeUrl } from "@/lib/format";
import { getProduct } from "@/lib/shop";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Box of the Month", description: "A different assortment of handcrafted confections each month, personally selected by our chocolatier. Buy once or subscribe." };

export default async function BoxPage() {
  const box = await getProduct("the-box-club");
  const v = box?.variants[0];
  const plan = v?.sellingPlans[0];
  return (
    <>
      <section className="bg-red text-ivory">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-2 md:items-center md:px-6 md:py-16">
          <div className="overflow-hidden rounded-3xl bg-white">
            <div className="aspect-square">{box && <ProductImage src={box.images[0]} alt="Preston's Box of the Month" sizes="(min-width: 768px) 46vw, 92vw" priority />}</div>
          </div>
          <div>
            <p className="t-kicker text-ivory/85">Box of the Month</p>
            <h1 className="t-h1 mt-3">A little something to look forward to.</h1>
            <p className="t-lede mt-4 text-ivory/90">
              Discover a different assortment of handcrafted confections each month, personally selected by our chocolatier. From familiar favorites to unexpected flavors and exclusive treats, there&rsquo;s always something worth discovering.
            </p>
          </div>
        </div>
      </section>

      {box && v && (
        <section className="mx-auto max-w-6xl px-5 py-12 md:px-6 md:py-16">
          <h2 className="t-h2">Get your box</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="flex flex-col rounded-3xl border-2 border-red bg-white p-6">
              <p className="t-kicker text-red">Subscribe monthly</p>
              <p className="mt-2 text-3xl font-bold">
                {money(plan?.price ?? v.price)} <span className="text-lg font-normal text-muted">a month</span>
              </p>
              <p className="mt-2 text-lg">A new box delivered every month. {plan && plan.price < v.price && <>Save {money(v.price - plan.price)} on every box. </>}Cancel anytime from your account.</p>
              {plan && v.available ? (
                <a href={subscribeUrl(v.id, plan.id)} className="btn btn-red mt-auto !min-h-14 !text-lg">
                  Subscribe
                </a>
              ) : (
                <p className="mt-auto rounded-2xl bg-cream p-3 font-bold">Subscriptions are paused right now.</p>
              )}
              <p className="mt-2 text-sm text-muted">Subscriptions check out on our Shopify store.</p>
            </div>
            <div className="flex flex-col rounded-3xl border-2 border-line bg-white p-6">
              <p className="t-kicker text-red">One-time box</p>
              <div className="mt-2">
                <ProductBuy p={box} />
              </div>
              <p className="mt-3 text-muted">Perfect as a gift, or to try it first.</p>
            </div>
          </div>
        </section>
      )}

      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3 md:px-6 md:py-16">
          {[
            ["What's inside", "Each assortment is personally selected by our chocolatier and may include familiar favorites, seasonal confections, new creations and exclusive treats."],
            ["Billing", "Subscriptions are billed monthly through our Shopify store. You can manage or cancel your subscription by signing in to your account."],
            ["Shipping", "We ship Monday to Thursday so your chocolate doesn't sit in a warehouse over the weekend. Shipping is calculated at checkout."],
          ].map(([h, t]) => (
            <div key={h}>
              <h3 className="t-h3">{h}</h3>
              <p className="mt-2 text-lg leading-relaxed">{t}</p>
            </div>
          ))}
        </div>
        {/* TODO(Preston's): confirm terms, pricing and shipping before launch (brief) */}
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 md:px-6">
        <p className="text-lg">
          Questions about your subscription? Call us at{" "}
          <a href={SITE.tel} className="font-bold underline">
            {SITE.phone}
          </a>{" "}
          or{" "}
          <Link href="/contact" className="font-bold underline">
            send us a message
          </Link>
          .
        </p>
      </section>
    </>
  );
}
