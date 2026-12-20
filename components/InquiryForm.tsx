import { SITE } from "@/lib/site";

export type Field = { name: string; label: string; type?: "text" | "email" | "tel" | "date" | "number" | "textarea" | "select"; required?: boolean; options?: string[]; autoComplete?: string; hint?: string };

/**
 * Inquiry form that sends through the Preston's Shopify store contact form, so every request
 * lands in the shop's inbox. Shopify shows its own confirmation page after sending.
 * Extra fields arrive in the email labelled with their names.
 */
export function InquiryForm({ topic, fields, submit, note }: { topic: string; fields: Field[]; submit: string; note?: string }) {
  return (
    <form method="post" action={`${SITE.shop}/contact#contact_form`} acceptCharset="UTF-8" className="grid gap-5 rounded-3xl border border-line bg-white p-5 md:grid-cols-2 md:p-8">
      <input type="hidden" name="form_type" value="contact" />
      <input type="hidden" name="utf8" value="✓" />
      <input type="hidden" name="contact[Topic]" value={topic} />
      {fields.map((f) => {
        const id = `f-${f.name}`;
        const name = f.name === "email" ? "contact[email]" : f.name === "name" ? "contact[name]" : f.name === "phone" ? "contact[phone]" : f.name === "body" ? "contact[body]" : `contact[${f.label}]`;
        const wide = f.type === "textarea";
        return (
          <div key={f.name} className={wide ? "md:col-span-2" : ""}>
            <label htmlFor={id} className="block text-lg font-bold">
              {f.label} {!f.required && <span className="font-normal text-muted">(optional)</span>}
            </label>
            {f.hint && <p className="text-muted">{f.hint}</p>}
            {f.type === "textarea" ? (
              <textarea id={id} name={name} required={f.required} className="field mt-2" />
            ) : f.type === "select" ? (
              <select id={id} name={name} required={f.required} className="field mt-2" defaultValue="">
                <option value="" disabled>
                  Choose one
                </option>
                {f.options?.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input id={id} name={name} type={f.type ?? "text"} required={f.required} autoComplete={f.autoComplete} className="field mt-2" />
            )}
          </div>
        );
      })}
      <div className="md:col-span-2">
        <button type="submit" className="btn btn-red w-full !min-h-14 !text-lg md:w-auto">
          {submit}
        </button>
        {note && <p className="mt-3 text-muted">{note}</p>}
        <p className="mt-3 text-base text-muted">
          We only use your details to reply to you. We never sell them.{" "}
          <a href={`${SITE.shop}/policies/privacy-policy`} className="underline">
            Privacy policy
          </a>
        </p>
      </div>
    </form>
  );
}

export const CONTACT_FIELDS: Field[] = [
  { name: "name", label: "Your name", required: true, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
];
