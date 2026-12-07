import type { Metadata } from "next";
import Link from "next/link";
import { PhotoPlaceholder } from "@/components/ProductImage";
import { PageTitle } from "@/components/Section";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Visit Us", description: "Preston's Candy & Ice Cream, 1170 Broadway, Burlingame, CA 94010. (650) 455-9237." };

export default function Visit() {
  return (
    <>
      <PageTitle kicker="Visit us" title="Come on in." tone="choc">
        Visit our original candy shop on Broadway, where we&rsquo;ve been making chocolates and confections since 1946. Discover classic favorites, seasonal specialties and treats available only in-store. We look forward to welcoming you!
      </PageTitle>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-2 md:px-6 md:py-16">
        <div className="space-y-6 text-xl">
          <div>
            <h2 className="text-lg font-bold">Address</h2>
            <p>
              {SITE.street}
              <br />
              {SITE.city}, {SITE.region} {SITE.zip}
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold">Hours</h2>
            {SITE.hours ? (
              <ul>
                {SITE.hours.map((h) => (
                  <li key={h.days}>
                    {h.days}: {h.time}
                  </li>
                ))}
              </ul>
            ) : (
              <p>
                Call for today&rsquo;s hours:{" "}
                <a href={SITE.tel} className="underline">
                  {SITE.phone}
                </a>
              </p>
            )}
          </div>
          <div>
            <h2 className="text-lg font-bold">Contact</h2>
            <p>
              <a href={SITE.tel} className="underline">
                {SITE.phone}
              </a>
              <br />
              <a href={`mailto:${SITE.email}`} className="break-all underline">
                {SITE.email}
              </a>
            </p>
          </div>
          <div className="grid gap-3 sm:flex">
            <a href={SITE.maps} target="_blank" rel="noopener" className="btn btn-red !min-h-14 !text-lg">
              Get directions
            </a>
            <Link href="/ice-cream" className="btn btn-line !min-h-14 !text-lg">
              Ice cream menu
            </Link>
          </div>
        </div>
        <div className="grid gap-4">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line">
            <iframe title="Map: Preston's Candy & Ice Cream, 1170 Broadway, Burlingame" src={SITE.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <PhotoPlaceholder label="Storefront" className="aspect-square rounded-3xl" />
            <PhotoPlaceholder label="Neon sign at night" className="aspect-square rounded-3xl" />
          </div>
        </div>
      </section>
      <section className="bg-cream">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-6">
          <div>
            <p className="t-h2">Sweet moments are worth sharing.</p>
            <p className="mt-1 text-lg text-muted">{SITE.instagramHandle}</p>
          </div>
          <a href={SITE.instagram} target="_blank" rel="noopener" className="btn btn-red !min-h-14 !text-lg">
            Follow us on Instagram
          </a>
        </div>
      </section>
    </>
  );
}
