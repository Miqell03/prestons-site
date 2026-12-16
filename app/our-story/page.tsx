import type { Metadata } from "next";
import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";
import { PhotoPlaceholder, ProductImage } from "@/components/ProductImage";
import { PageTitle } from "@/components/Section";

export const metadata: Metadata = { title: "Our Story", description: "Little store. Big story. Preston's has been making candy on Broadway in Burlingame since 1946." };

// From Preston's "Timeline" document (Dec 2026)
type Step = { year: string; title: string; text: string[]; photo?: boolean; cta?: { href: string; label: string } };
const TIMELINE: Step[] = [
  { year: "1946", title: "Where It All Began", photo: true, text: ["After returning home from World War II, Art Preston opened our little candy shop on Broadway with the help of a $5,000 G.I. loan. His love for candy making was the beginning of a tradition that lives on in our kitchen today."] },
  { year: "1985", title: "A Well-Earned Retirement", text: ["After nearly four decades of making candy, Art decided it was time to retire and sold Preston\u2019s. But his candy-making days weren\u2019t quite over."] },
  { year: "1992", title: "Back to Broadway", text: ["Art returned to Preston\u2019s, purchasing the shop back and getting back to what he loved most: making candy."] },
  { year: "1996", title: "Celebrating 50 Sweet Years", text: ["Preston\u2019s turns 50! Half a century of chocolates, candies and sweet memories on Broadway."] },
  { year: "1997", title: "A Tradition in Good Hands", text: ["Irene and George Preston became the new owners of our little candy shop. Despite sharing Art\u2019s last name, they were not related. Under his guidance, they learned his recipes and candy-making techniques, keeping the Preston\u2019s tradition alive."] },
  { year: "2011", title: "65 Years of Sweet Memories", text: ["We celebrated 65 years of candy making, continuing to welcome familiar faces and new generations through our doors on Broadway."] },
  { year: "2020", title: "An Uncertain Chapter", text: ["Like many small businesses, we faced difficult times during the pandemic. After decades of serving our community, the future of our little candy shop was uncertain."] },
  {
    year: "2022",
    title: "A Community with a Sweet Heart",
    photo: true,
    text: [
      "When the future of Preston\u2019s was uncertain, our community showed up. With the help of local volunteers, Irene introduced the Rescue Box, a special assortment of confections created to help keep our doors open.",
      "What began as an effort to save our little candy shop became the inspiration for our Box of the Month, a tradition we proudly continue today, sharing a little piece of Preston\u2019s with customers near and far.",
    ],
    cta: { href: "/box-of-the-month", label: "Discover our Box of the Month" },
  },
  { year: "2023", title: "A New Chapter, the Same Sweet Tradition", photo: true, text: ["Chocolatier Javier Santiago took ownership of Preston\u2019s with a commitment to keeping its legacy alive. With the support of his family and the community, Javier carried our traditions forward, preserving beloved recipes while introducing chocolate and confectionery creations of his own."] },
  {
    year: "2026",
    title: "Broadway Shines a Little Brighter",
    photo: true,
    text: ["After 50 years in the dark, our historic neon sign lit up Broadway once again, thanks to the support of our wonderful community. More than just a sign, it\u2019s a piece of Burlingame\u2019s history, a reminder of generations of sweet memories and a symbol of the many more to come."],
    cta: { href: "/visit", label: "Come in to see it" },
  },
  {
    year: "2026",
    title: "80 Years and Counting",
    text: [
      "Eighty years later, we\u2019re still here on Broadway, making our chocolates and confections by hand, in small batches. We still use our original copper candy-making pots and continue to make some of the very same recipes Art introduced in 1946, alongside new favorites created by Javier.",
      "To everyone who has made Preston\u2019s a part of their lives, thank you for being part of our story. Here\u2019s to many more sweet years together.",
    ],
  },
];

// Customer memories, shown after review. TODO(Preston's): add approved submissions here
const MEMORIES = [{ text: "Thinking of Preston's brings back warm memories of my early childhood. I would walk there with my mom… I absolutely love that store.", who: "A longtime customer" }];

const JAVIER_IMG = "https://prestonscandyshop.com/cdn/shop/files/Javier-photo.png";

export default function OurStory() {
  return (
    <>
      <PageTitle kicker="Our story" title="Little store. Big story." tone="cream">
        Every little shop has a story. Ours began in 1946 on Broadway in Burlingame, California. Generations later, we&rsquo;re still making life a little sweeter.
      </PageTitle>

      <section className="mx-auto max-w-4xl px-5 py-12 md:px-6 md:py-16">
        <h2 className="t-h2">Through the years</h2>
        <ol className="relative mt-8 border-l-4 border-red pl-6 md:pl-10">
          {TIMELINE.map((t) => (
            <li key={t.title} className="relative pb-12 last:pb-0">
              <span aria-hidden className="absolute -left-[2.15rem] top-1 h-5 w-5 rounded-full border-4 border-ivory bg-red md:-left-[3.15rem]" />
              <p className="font-serif text-4xl font-bold text-red">{t.year}</p>
              <h3 className="t-h3 mt-1">{t.title}</h3>
              {t.text.map((para) => (
                <p key={para.slice(0, 24)} className="mt-3 text-xl leading-relaxed">
                  {para}
                </p>
              ))}
              {t.cta && (
                <Link href={t.cta.href} className="btn btn-line mt-5">
                  {t.cta.label}
                </Link>
              )}
              {t.photo && <PhotoPlaceholder label={`${t.year} photo`} className="mt-5 aspect-[16/9] max-w-xl rounded-2xl" />}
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
        <p className="t-kicker text-red">Sweet since 1946.</p>
        <h2 className="t-h2 mt-2">Our story continues with you.</h2>
        <p className="t-lede mt-3 text-muted">Generations of sweet memories. What&rsquo;s yours?</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn btn-red !min-h-14 !text-lg">
            Shop our confections
          </Link>
          <a href="#memories" className="btn btn-line !min-h-14 !text-lg">
            Share a memory
          </a>
        </div>
      </section>
    </>
  );
}
