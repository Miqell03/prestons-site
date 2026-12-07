import type { Metadata } from "next";
import { CONTACT_FIELDS, InquiryForm } from "@/components/InquiryForm";
import { PageTitle } from "@/components/Section";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with Preston's Candy & Ice Cream in Burlingame." };

export default function Contact() {
  return (
    <>
      <PageTitle kicker="Contact" title="We'd love to hear from you." />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 md:grid-cols-[1fr_2fr] md:px-6">
        <div className="space-y-5 text-lg">
          <div>
            <p className="font-bold">Call</p>
            <a href={SITE.tel} className="underline underline-offset-4">
              {SITE.phone}
            </a>
          </div>
          <div>
            <p className="font-bold">Email</p>
            <a href={`mailto:${SITE.email}`} className="break-all underline underline-offset-4">
              {SITE.email}
            </a>
          </div>
          <div>
            <p className="font-bold">Visit</p>
            <p>
              {SITE.street}
              <br />
              {SITE.city}, {SITE.region} {SITE.zip}
            </p>
          </div>
        </div>
        <InquiryForm topic="General question" submit="Send message" fields={[...CONTACT_FIELDS, { name: "body", label: "Message", type: "textarea", required: true }]} />
      </section>
    </>
  );
}
