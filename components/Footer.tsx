import Link from "next/link";
import { SITE } from "@/lib/site";
import { EmailSignup } from "./EmailSignup";

const COLS = [
  { title: "Shop", links: [["/shop", "Shop All"], ["/shop?c=bestsellers", "Bestsellers"], ["/shop?c=gifts", "Gifts"], ["/box-of-the-month", "Box of the Month"]] },
  { title: "Preston's", links: [["/our-story", "Our Story"], ["/ice-cream", "Ice Cream"], ["/visit", "Visit Us"]] },
  { title: "Work with us", links: [["/custom-orders", "Custom Orders"], ["/fundraising", "Fundraising"], ["/wholesale", "Wholesale"]] },
  { title: "Help", links: [["/contact", "Contact"], ["/faq", "FAQs"], ["/shipping", "Shipping"], [`${SITE.shop}/policies/privacy-policy`, "Privacy policy"], [`${SITE.shop}/policies/refund-policy`, "Refund policy"], [`${SITE.shop}/policies/shipping-policy`, "Shipping policy"], [`${SITE.shop}/policies/terms-of-service`, "Terms of service"]] },
] as const;

export function Footer() {
  return (
    <footer>
      <EmailSignup />
      <div className="bg-choc text-ivory">
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-6">
          <div className="grid gap-10 md:grid-cols-[1.3fr_repeat(4,1fr)]">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/badge-cream.png" alt="Preston's Candy & Ice Cream, since 1946" width={260} height={193} className="h-auto w-[150px]" />
              <p className="mt-5 leading-relaxed">
                {SITE.street}
                <br />
                {SITE.city}, {SITE.region} {SITE.zip}
              </p>
              <a href={SITE.tel} className="mt-1 inline-flex min-h-11 items-center font-bold underline underline-offset-4">
                {SITE.phone}
              </a>
              <p className="text-ivory/75">{SITE.hours ? SITE.hours.map((h) => `${h.days} ${h.time}`).join(" · ") : "Call for today's hours"}</p>
            </div>
            {COLS.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <p className="font-bold text-ivory">{c.title}</p>
                <ul className="mt-2">
                  {c.links.map(([href, label]) => (
                    <li key={href}>
                      <Link href={href} className="inline-flex min-h-11 items-center text-ivory/85 hover:text-ivory hover:underline">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-3 border-t border-ivory/15 pt-6 text-sm text-ivory/70 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Preston&rsquo;s Candy &amp; Ice Cream · Sweet Since 1946.</p>
            <p className="flex gap-4">
              <a href={SITE.instagram} target="_blank" rel="noopener" className="font-bold text-ivory hover:underline">
                Instagram
              </a>
              {SITE.facebook && (
                <a href={SITE.facebook} target="_blank" rel="noopener" className="font-bold text-ivory hover:underline">
                  Facebook
                </a>
              )}
            </p>
          </div>
        </div>
        <div aria-hidden className="stripes h-3" />
      </div>
    </footer>
  );
}
