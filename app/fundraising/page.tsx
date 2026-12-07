import type { Metadata } from "next";
import { CONTACT_FIELDS, InquiryForm } from "@/components/InquiryForm";
import { PageTitle } from "@/components/Section";

export const metadata: Metadata = { title: "Fundraising", description: "Chocolate and ice cream fundraisers for schools, teams and community groups." };

export default function Fundraising() {
  return (
    <>
      <PageTitle kicker="Fundraising" title="A little sweetness for a good cause." tone="red">
        Good treats can do good things. Whether you&rsquo;re raising funds for your school, sports team or community organization, make your next fundraiser a little sweeter with Preston&rsquo;s.
      </PageTitle>
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-12 md:grid-cols-2 md:px-6 md:py-16">
        {[
          ["Chocolate fundraisers", "Sell Preston's handcrafted chocolates and confections to raise money for your group."],
          ["Ice cream fundraisers", "Bring your group together for ice cream at our Burlingame shop."],
        ].map(([h, t]) => (
          <div key={h} className="rounded-3xl bg-cream p-6">
            <h2 className="t-h3">{h}</h2>
            <p className="mt-2 text-lg">{t}</p>
          </div>
        ))}
        {/* TODO(Preston's): how each fundraiser works (minimums, percentages) once confirmed */}
      </section>
      <section id="plan" className="bg-cream py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-5 md:px-6">
          <h2 className="t-h2">Let&rsquo;s plan your fundraiser</h2>
          <div className="mt-8">
            <InquiryForm
              topic="Fundraising"
              submit="Let's plan your fundraiser"
              fields={[
                CONTACT_FIELDS[0],
                { name: "title", label: "Title" },
                { name: "org", label: "Organization", required: true },
                CONTACT_FIELDS[1],
                { ...CONTACT_FIELDS[2], required: true },
                { name: "body", label: "Message", type: "textarea", required: true },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
