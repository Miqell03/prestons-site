import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/Section";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "FAQs", description: "Answers about ordering, shipping, Box of the Month, ice cream and custom orders at Preston's." };

// Only facts we know from the shop and the brief. TODO(Preston's): review and add more.
const FAQ: [string, React.ReactNode][] = [
  ["When do you ship?", <>We ship Monday to Thursday. We don&rsquo;t ship Friday to Sunday so chocolate isn&rsquo;t left sitting in a shipping facility over the weekend. <Link href="/shipping" className="font-bold underline">Shipping details</Link></>],
  ["How much is shipping?", "Shipping is calculated at checkout, based on where your order is going."],
  ["How do I pay?", "Checkout is secure through our Shopify store. You can pay with a card, Shop Pay, Apple Pay or Google Pay."],
  ["Can I order ice cream online?", "Ice cream is available only at our shop in Burlingame. Come by for a scoop, or take home a pint or quart."],
  ["How does Box of the Month work?", <>Buy a single box, or subscribe to get a new assortment every month. You can manage or cancel your subscription by signing in to your account. <Link href="/box-of-the-month" className="font-bold underline">Learn more</Link></>],
  ["Do you make custom chocolates?", <>Yes: custom chocolates, personalized shapes and logos, wedding favors and corporate gifts. <Link href="/custom-orders" className="font-bold underline">Request a custom order</Link></>],
  ["Do your chocolates contain allergens?", "Our chocolates are made in a kitchen that also handles milk, soy, eggs, peanuts, tree nuts and wheat. Each product page lists its ingredients. If you have an allergy, please call us before ordering."],
  ["Which recipes are originals?", "Our honeycomb and peppermint chews are made from the original 1946 recipes. Many other treats are Javier's own creations."],
  ["What are your store hours?", <>{SITE.hours?.map((h) => `${h.days}: ${h.time}`).join(". ")}. Holiday hours may change, so please call <a href={SITE.tel} className="font-bold underline">{SITE.phone}</a> if you&rsquo;re unsure.</>],
];

export default function Faq() {
  return (
    <>
      <PageTitle kicker="Help" title="Frequently asked questions" />
      <section className="mx-auto max-w-3xl px-5 pb-16 md:px-6">
        <div className="divide-y divide-line border-y border-line">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group py-2">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-xl font-bold">
                {q}
                <span aria-hidden className="text-2xl text-red transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="pb-4 text-lg leading-relaxed">{a}</div>
            </details>
          ))}
        </div>
        <p className="mt-8 text-lg">
          Still have a question?{" "}
          <Link href="/contact" className="font-bold text-red underline">
            Contact us
          </Link>
        </p>
      </section>
    </>
  );
}
