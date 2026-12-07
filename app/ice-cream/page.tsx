import type { Metadata } from "next";
import { PhotoPlaceholder } from "@/components/ProductImage";
import { PageTitle } from "@/components/Section";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Ice Cream", description: "Scoops, waffle cones, sundaes, banana splits and more, only at our shop in Burlingame, California." };

/** The menu. Edit freely: no prices, ice cream is in-store only. */
const MENU = [
  "Scoops & Cones",
  "Ice Cream Quarts and Pints",
  "Milkshakes & Floats",
  "Sundaes",
  "Banana Splits",
  "Ice Cream Pies",
  "Presti Bars",
  "Chocolate-Covered Bananas",
];
// TODO(Preston's): current flavor list
const FLAVORS: string[] = [];

export default function IceCream() {
  return (
    <>
      <PageTitle kicker="Ice cream" title="Life is better by the scoop." tone="cream">
        From freshly made waffle cones and classic sundaes to old-fashioned banana splits, we serve ice cream just the way you remember it. Stop by our shop in Burlingame, CA for your favorite scoop, or take home a pint or quart to share with the family.
      </PageTitle>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-2 md:px-6 md:py-16">
        <div className="rounded-3xl bg-choc p-7 text-ivory md:p-9">
          <h2 className="t-h2">Our menu</h2>
          <ul className="mt-6 divide-y divide-ivory/15 text-xl">
            {MENU.map((m) => (
              <li key={m} className="py-3">
                {m}
              </li>
            ))}
          </ul>
          <h3 className="t-h3 mt-8">Today&rsquo;s flavors</h3>
          {FLAVORS.length ? (
            <p className="mt-2 text-lg">{FLAVORS.join(" · ")}</p>
          ) : (
            <p className="mt-2 text-lg text-ivory/85">Flavors change. See the board when you come in, or call us.</p>
          )}
          <p className="mt-6 text-ivory/80">Ice cream is available only at our Burlingame shop. Our waffle cones are made in-house.</p>
        </div>
        <div className="grid gap-4">
          <PhotoPlaceholder label="Waffle cones" className="aspect-[16/10] rounded-3xl" />
          <div className="grid grid-cols-2 gap-4">
            <PhotoPlaceholder label="Sundae" className="aspect-square rounded-3xl" />
            <PhotoPlaceholder label="The counter" className="aspect-square rounded-3xl" />
          </div>
        </div>
      </section>
      <section className="bg-red text-ivory">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-6">
          <div>
            <p className="t-h2">Find our shop</p>
            <p className="mt-1 text-lg">
              {SITE.street}, {SITE.city} · {SITE.phone}
            </p>
          </div>
          <a href={SITE.maps} target="_blank" rel="noopener" className="btn btn-ivory !min-h-14 !text-lg">
            Get directions
          </a>
        </div>
      </section>
    </>
  );
}
