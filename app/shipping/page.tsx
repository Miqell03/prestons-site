import type { Metadata } from "next";
import { PageTitle } from "@/components/Section";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Shipping", description: "We ship Monday to Thursday so your chocolate arrives in good shape." };

export default function Shipping() {
  return (
    <>
      <PageTitle kicker="Help" title="Shipping information" />
      <section className="prose-p mx-auto max-w-3xl px-5 pb-16 text-lg leading-relaxed md:px-6">
        <p>
          <strong>We ship Monday through Thursday.</strong> We don&rsquo;t ship Friday to Sunday, to keep your treats from melting in a shipping facility over the weekend.
        </p>
        <p>
          Please ship to an address where someone can bring the package inside as soon as it arrives. The delivery service decides whether to leave a package or try again another day, and treats left outside or delayed in transit may melt.
        </p>
        <p>
          We aren&rsquo;t responsible for packages that are delayed or returned because of an incorrect shipping address. Reshipping a returned package costs extra, and we can&rsquo;t reship packages whose contents have melted or spoiled.
        </p>
        <p>Shipping costs are calculated at checkout.</p>
        <p>
          Questions about shipping? Email{" "}
          <a href={`mailto:${SITE.email}`} className="font-bold underline">
            {SITE.email}
          </a>
          .
        </p>
        <p>
          <a href={`${SITE.shop}/policies/shipping-policy`} className="font-bold text-red underline">
            Read the full shipping policy
          </a>
        </p>
      </section>
    </>
  );
}
