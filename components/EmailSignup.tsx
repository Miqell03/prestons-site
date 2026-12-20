import { SITE } from "@/lib/site";

/**
 * Newsletter signup that posts to the Preston's Shopify store (adds a subscribed customer).
 * Shopify shows its own confirmation page afterwards.
 */
export function EmailSignup({ tone = "red" }: { tone?: "red" | "cream" }) {
  const dark = tone === "red";
  return (
    <section aria-labelledby="signup-title" className={dark ? "bg-red text-ivory" : "bg-cream"}>
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-14 md:grid-cols-2 md:items-center md:px-6">
        <div>
          <h2 id="signup-title" className="t-h2">Something sweet in your inbox.</h2>
          <p className="t-lede mt-3 opacity-90">Seasonal batches, new creations and the occasional treat. No spam.</p>
        </div>
        <form method="post" action={`${SITE.shop}/contact#newsletter`} acceptCharset="UTF-8" className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <input type="hidden" name="form_type" value="customer" />
          <input type="hidden" name="utf8" value="✓" />
          <input type="hidden" name="contact[tags]" value="newsletter" />
          <label htmlFor="signup-email" className="sr-only">
            Email address
          </label>
          <input id="signup-email" name="contact[email]" type="email" required autoComplete="email" placeholder="Your email address" className="field flex-1 !border-transparent text-choc" />
          <button type="submit" className={`btn ${dark ? "btn-ivory" : "btn-red"} !min-h-[3.25rem]`}>
            Sign up
          </button>
          <p className="basis-full text-base opacity-90 sm:order-last">
            By signing up you agree to get emails from Preston&rsquo;s. Unsubscribe anytime.{" "}
            <a href={`${SITE.shop}/policies/privacy-policy`} className="font-bold underline">
              Privacy policy
            </a>
          </p>
        </form>
      </div>
    </section>
  );
}
