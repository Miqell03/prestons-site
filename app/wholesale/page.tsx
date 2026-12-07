import type { Metadata } from "next";
import { CONTACT_FIELDS, InquiryForm } from "@/components/InquiryForm";
import { PageTitle } from "@/components/Section";

export const metadata: Metadata = { title: "Wholesale", description: "Bring Preston's handcrafted chocolates and confections to your shelves." };

export default function Wholesale() {
  return (
    <>
      <PageTitle kicker="A sweet partnership" title="Bring Preston's to your shelves." tone="cream">
        <p>We partner with retailers, specialty food stores and other businesses to bring our handcrafted chocolates and confections to more communities.</p>
        <p className="mt-3">
          From our signature honeycomb and traditional candies to our specialty chocolate bars, our collection offers something for customers who appreciate quality, craftsmanship and distinctive flavors.
        </p>
      </PageTitle>
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-5 md:px-6">
          <h2 className="t-h2">Interested in carrying Preston&rsquo;s? We&rsquo;d love to hear from you.</h2>
          <div className="mt-8">
            <InquiryForm
              topic="Wholesale"
              submit="Become a wholesale partner"
              fields={[...CONTACT_FIELDS, { name: "business", label: "Business name", required: true }, { name: "city", label: "City and state" }, { name: "body", label: "Tell us about your store", type: "textarea", required: true }]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
