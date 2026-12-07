import type { Metadata } from "next";
import { CONTACT_FIELDS, InquiryForm } from "@/components/InquiryForm";
import { PhotoPlaceholder } from "@/components/ProductImage";
import { PageTitle } from "@/components/Section";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Custom Orders", description: "Custom chocolates, personalized shapes and logos, wedding favors and corporate gifts from Preston's in Burlingame." };

const KINDS = [
  ["Custom chocolates", "Your flavors, your colors, your assortment."],
  ["Personalized shapes & logos", "Chocolate made in your shape or with your logo."],
  ["Weddings & celebrations", "Favors and treats for the big day."],
  ["Corporate gifting", "Thoughtful gifts for clients and teams."],
];

export default function CustomOrders() {
  return (
    <>
      <PageTitle kicker="Custom orders" title="Good chocolate. Your occasion." tone="choc">
        Some occasions call for something a little more personal. From custom chocolate designs to thoughtful corporate gifts, we create handcrafted confections that are uniquely yours.
      </PageTitle>
      <section className="mx-auto max-w-6xl px-5 py-12 md:px-6 md:py-16">
        <ul className="grid gap-6 md:grid-cols-4">
          {KINDS.map(([h, t]) => (
            <li key={h}>
              <PhotoPlaceholder label={h} className="aspect-square rounded-3xl" />
              <h2 className="t-h3 mt-4">{h}</h2>
              <p className="mt-1 text-lg text-muted">{t}</p>
            </li>
          ))}
        </ul>
      </section>
      <section id="request" className="bg-cream py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-5 md:px-6">
          <h2 className="t-h2">Request a custom order</h2>
          <p className="t-lede mt-3 text-muted">Tell us a little about it and we&rsquo;ll be in touch.</p>
          <div className="mt-8">
            <InquiryForm
              topic="Custom order"
              submit="Request a custom order"
              note={`Have a logo or design? Email it to ${SITE.email} after sending this form.`}
              fields={[
                ...CONTACT_FIELDS,
                { name: "type", label: "What's it for?", type: "select", required: true, options: ["Custom chocolates", "Personalized shapes or logo", "Wedding or celebration", "Corporate gifting", "Something else"] },
                { name: "date", label: "Event date", type: "date" },
                { name: "qty", label: "About how many?", type: "number" },
                { name: "budget", label: "Budget", hint: "A rough range is fine." },
                { name: "body", label: "Tell us about your project", type: "textarea", required: true },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
