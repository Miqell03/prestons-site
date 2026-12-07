import type { Metadata } from "next";
import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";
import { PhotoPlaceholder, ProductImage } from "@/components/ProductImage";
import { PageTitle } from "@/components/Section";

export const metadata: Metadata = { title: "Our Story", description: "Little store. Big history. Preston's has been making candy in Burlingame since 1946." };

// From the brief. TODO(Preston's): full timeline copy from the "Our Story" document
const TIMELINE = [
  ["1946", "Art Preston opens our store."],
  ["1997", "Irene and George take over, continuing traditions and preserving original recipes."],
  ["2023", "The shop faces possible closure. Javier buys the business to preserve its legacy."],
  ["2026", "With family and community help, Preston's reopens. The neon sign, dark for about 15 years, is relit."],
];

// Customer memories, shown after review. TODO(Preston's): add approved submissions here
const MEMORIES = [{ text: "Thinking of Preston's brings back warm memories of my early childhood. I would walk there with my mom… I absolutely love that store.", who: "A longtime customer" }];

const JAVIER_IMG = "https://prestonscandyshop.com/cdn/shop/files/Javier-photo.png";

export default function OurStory() {
  return (
    <>
      <PageTitle kicker="Our story" title="Little store. Big history." tone="cream">
        Established in 1946, Preston&rsquo;s Candy &amp; Ice Cream is a family-owned confectionery in Burlingame, California. A lot has changed since 1946. Good taste hasn&rsquo;t.
      </PageTitle>

      <section className="mx-auto max-w-4xl px-5 py-12 md:px-6 md:py-16">
        <h2 className="t-h2">Through the years</h2>
        <ol className="relative mt-8 border-l-4 border-red pl-6 md:pl-10">
          {TIMELINE.map(([year, text]) => (
            <li key={year} className="relative pb-10 last:pb-0">
              <span aria-hidden className="absolute -left-[2.15rem] top-1 h-5 w-5 rounded-full border-4 border-ivory bg-red md:-left-[3.15rem]" />
              <p className="font-serif text-4xl font-bold text-red">{year}</p>
              <p className="mt-2 text-xl leading-relaxed">{text}</p>
              <PhotoPlaceholder label={`${year} photo`} className="mt-4 aspect-[16/9] max-w-xl rounded-2xl" />
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-red text-ivory">
        <div className="mx-auto max-w-4xl px-5 py-12 md:px-6 md:py-16">
          <p className="t-kicker text-ivory/85">Original recipes</p>
          <h2 className="t-h2 mt-2">Still made the 1946 way.</h2>
          <p className="t-lede mt-4 text-ivory/90">
            Our honeycomb and peppermint chews are made from the original recipes, alongside many of Javier&rsquo;s own chocolate and confectionery creations.
          </p>
          <Link href="/shop?c=originals" className="btn btn-ivory mt-6">
            Shop Preston&rsquo;s Originals
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-2 md:items-center md:px-6 md:py-16">
        <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-choc">
          <ProductImage src={JAVIER_IMG} alt="Javier Santiago pouring chocolate" sizes="(min-width: 768px) 46vw, 92vw" className="!bg-choc !object-cover" />
        </div>
        <div>
          <p className="t-kicker text-red">Meet our chocolatier</p>
          <h2 className="t-h2 mt-2">Made by hand. Packed by hand. Always in small batches.</h2>
          <div className="prose-p t-lede mt-4">
            <p>
              Javier Santiago began his career as a teenage custodian in a chocolate factory, where he was introduced to the art of candy making. Over the years, he mastered the craft, working his way up to become a chocolatier, manager and confectionery consultant.
            </p>
            <p>
              After renting kitchen space at Preston&rsquo;s, Javier purchased the business to keep its doors open and preserve its legacy. With the support of his family, he continues the candy-making traditions that began in 1946.
            </p>
          </div>
        </div>
      </section>

      <section id="memories" className="bg-cream py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-5 md:px-6">
          <p className="t-kicker text-red">Sweet memories</p>
          <h2 className="t-h2 mt-2">Share your Preston&rsquo;s memory.</h2>
          <p className="t-lede mt-3 text-muted">Preston&rsquo;s has been part of so many sweet memories since 1946. We would love to hear yours.</p>
          <ul className="mt-8 grid gap-4">
            {MEMORIES.map((m) => (
              <li key={m.text} className="rounded-3xl bg-ivory p-6">
                <p className="font-serif text-2xl leading-snug">&ldquo;{m.text}&rdquo;</p>
                <p className="mt-3 text-muted">{m.who}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <InquiryForm
              topic="Preston's memory"
              submit="Share my memory"
              note="We read every memory and may share some here, with your first name only."
              fields={[
                { name: "name", label: "First name", required: true, autoComplete: "given-name" },
                { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
                { name: "body", label: "Your memory", type: "textarea", required: true },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="py-12 text-center md:py-16">
        <h2 className="t-h2">Taste a little history.</h2>
        <Link href="/shop" className="btn btn-red mt-6 !min-h-14 !text-lg">
          Shop now
        </Link>
      </section>
    </>
  );
}
